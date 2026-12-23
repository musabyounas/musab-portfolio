const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { Message } = require('../models');
const { sendContactNotification } = require('../utils/mailer');

/** Public: save a contact-form message and email the owner. */
exports.create = asyncHandler(async (req, res) => {
  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (req.body.website) return res.status(201).json({ message: 'Message sent' });

  const { name, email, subject, message } = req.body;
  const doc = await Message.create({ name, email, subject, message });

  const result = await sendContactNotification(doc);
  if (result.sent) await Message.updateOne({ _id: doc._id }, { emailed: true });

  res.status(201).json({ message: 'Message sent. Thank you, I will get back to you soon.' });
});

exports.list = asyncHandler(async (req, res) => {
  const filter = req.query.unread === 'true' ? { read: false } : {};
  res.json(await Message.find(filter).sort({ createdAt: -1 }).lean());
});

exports.setRead = asyncHandler(async (req, res) => {
  const read = req.body.read !== false;
  const doc = await Message.findByIdAndUpdate(req.params.id, { read }, { new: true });
  if (!doc) throw new AppError('Not found', 404);
  res.json(doc);
});

exports.remove = asyncHandler(async (req, res) => {
  const doc = await Message.findByIdAndDelete(req.params.id);
  if (!doc) throw new AppError('Not found', 404);
  res.json({ message: 'Deleted' });
});
