const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const AppError = require('../utils/AppError');

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');

const UPLOAD_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'application/pdf': '.pdf' };
const RESUME_TYPES = { 'application/pdf': '.pdf' };

/** Build a multer instance. File names are random and the extension comes from the MIME type, never from the client. */
function makeUpload(allowed, maxMB) {
  return multer({
    storage: multer.diskStorage({
      destination: UPLOAD_DIR,
      filename: (req, file, cb) =>
        cb(null, `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${allowed[file.mimetype]}`),
    }),
    limits: { fileSize: maxMB * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) =>
      allowed[file.mimetype]
        ? cb(null, true)
        : cb(new AppError(`Unsupported file type. Allowed: ${Object.keys(allowed).join(', ')}`, 415)),
  });
}

module.exports = {
  UPLOAD_DIR,
  uploadImage: makeUpload(UPLOAD_TYPES, 5).single('file'),
  uploadResume: makeUpload(RESUME_TYPES, 5).single('file'),
};
