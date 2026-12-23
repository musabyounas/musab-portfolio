const bcrypt = require('bcryptjs');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { Admin } = require('../models');
const { signToken } = require('../middleware/auth');

// Compared against when the email is unknown so response time doesn't reveal valid emails.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email }).select('+passwordHash');
  const ok = await bcrypt.compare(password, admin ? admin.passwordHash : DUMMY_HASH);
  if (!admin || !ok) throw new AppError('Invalid email or password', 401);
  res.json({ token: signToken(admin.id), admin: { id: admin.id, email: admin.email } });
});

exports.me = (req, res) => res.json({ id: req.admin.id, email: req.admin.email });

exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin.id).select('+passwordHash');
  if (!(await bcrypt.compare(currentPassword, admin.passwordHash))) {
    throw new AppError('Current password is incorrect', 401);
  }
  admin.passwordHash = await bcrypt.hash(newPassword, 12);
  await admin.save();
  res.json({ message: 'Password updated' });
});
