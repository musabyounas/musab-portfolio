const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { Admin } = require('../models');

/** Require a valid admin JWT in `Authorization: Bearer <token>`. */
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) throw new AppError('Not authorized', 401);

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw new AppError('Session expired or invalid. Please log in again.', 401);
  }

  const admin = await Admin.findById(payload.id);
  if (!admin) throw new AppError('Not authorized', 401);
  req.admin = admin;
  next();
});

/** Like protect, but never rejects: sets req.admin when a valid token is present. */
const optionalAuth = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (token) {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
      req.admin = await Admin.findById(payload.id);
    } catch {
      /* invalid token: treat as a public visitor */
    }
  }
  next();
});

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

module.exports = { protect, optionalAuth, signToken };
