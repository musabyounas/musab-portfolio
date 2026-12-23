const fs = require('fs');
const path = require('path');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { Profile } = require('../models');
const { UPLOAD_DIR } = require('../middleware/upload');

// Fields managed by the server or by dedicated upload endpoints.
const LOCKED = ['_id', '__v', 'createdAt', 'updatedAt', 'resumeDownloads', 'resumeUrl'];

const publicUrl = (filename) => `${process.env.SERVER_URL || ''}/uploads/${filename}`;

exports.get = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne().lean();
  if (!profile) throw new AppError('Profile has not been set up yet. Run: npm run seed', 404);
  res.json(profile);
});

exports.update = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  LOCKED.forEach((k) => delete data[k]);
  let profile = await Profile.findOne();
  if (!profile) profile = new Profile(data);
  else profile.set(data);
  await profile.save();
  res.json(profile);
});

/** Generic image upload (project screenshots, certificates, avatar). Returns the public URL. */
exports.uploadImage = (req, res) => {
  if (!req.file) throw new AppError('No file uploaded', 400);
  res.status(201).json({ url: publicUrl(req.file.filename) });
};

/** Upload the PDF resume and attach it to the profile. */
exports.uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('No file uploaded', 400);
  const profile = await Profile.findOne();
  if (!profile) throw new AppError('Create the profile first', 400);

  // Remove the previous resume file, if any.
  if (profile.resumeUrl) {
    const old = path.join(UPLOAD_DIR, path.basename(profile.resumeUrl));
    fs.promises.unlink(old).catch(() => {});
  }
  profile.resumeUrl = publicUrl(req.file.filename);
  await profile.save();
  res.status(201).json({ url: profile.resumeUrl });
});

/** Public: count the download, then send the PDF as an attachment. */
exports.downloadResume = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne();
  if (!profile || !profile.resumeUrl) throw new AppError('Resume not available yet', 404);

  const file = path.join(UPLOAD_DIR, path.basename(profile.resumeUrl)); // basename blocks path traversal
  if (!fs.existsSync(file)) throw new AppError('Resume file is missing on the server', 404);

  await Profile.updateOne({ _id: profile._id }, { $inc: { resumeDownloads: 1 } });
  const safeName = `${(profile.name || 'Resume').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_')}_Resume.pdf`;
  res.download(file, safeName);
});
