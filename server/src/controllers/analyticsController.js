const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { Stat, Project, Profile, Message } = require('../models');

const today = () => new Date().toISOString().slice(0, 10);

/** Public: count one page view for today. Called once per visit by the client. */
exports.trackView = asyncHandler(async (req, res) => {
  await Stat.updateOne({ date: today() }, { $inc: { views: 1 } }, { upsert: true });
  res.status(204).end();
});

/** Public: count one view of a project (modal or detail page opened). */
exports.trackProjectView = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: String(id) };
  const doc = await Project.findOneAndUpdate(query, { $inc: { views: 1 } });
  if (!doc) throw new AppError('Not found', 404);
  res.status(204).end();
});

/** Admin: dashboard numbers. */
exports.summary = asyncHandler(async (req, res) => {
  const since = new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10);

  const [totalAgg, daily, topProjects, profile, unread, totalMessages] = await Promise.all([
    Stat.aggregate([{ $group: { _id: null, views: { $sum: '$views' } } }]),
    Stat.find({ date: { $gte: since } }).sort({ date: 1 }).select('date views -_id').lean(),
    Project.find({ views: { $gt: 0 } }).sort({ views: -1 }).limit(5).select('title slug views').lean(),
    Profile.findOne().select('resumeDownloads').lean(),
    Message.countDocuments({ read: false }),
    Message.estimatedDocumentCount(),
  ]);

  res.json({
    totalViews: totalAgg[0]?.views || 0,
    viewsLast30Days: daily,
    topProjects,
    resumeDownloads: profile?.resumeDownloads || 0,
    unreadMessages: unread,
    totalMessages,
  });
});
