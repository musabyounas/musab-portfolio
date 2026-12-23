const rateLimit = require('express-rate-limit');

/**
 * Remove any key starting with "$" or containing "." from request data, which
 * blocks NoSQL operator injection such as { "email": { "$gt": "" } }.
 */
function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) {
      if (key.startsWith('$') || key.includes('.')) delete value[key];
      else value[key] = clean(value[key]);
    }
  }
  return value;
}

const mongoSanitize = (req, res, next) => {
  if (req.body) clean(req.body);
  if (req.params) clean(req.params);
  // Express 4 exposes req.query as a plain object we may mutate.
  if (req.query) clean(req.query);
  next();
};

const limiter = (windowMs, max, message) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message },
  });

module.exports = {
  mongoSanitize,
  apiLimiter: limiter(15 * 60 * 1000, 300, 'Too many requests, please slow down.'),
  loginLimiter: limiter(15 * 60 * 1000, 10, 'Too many login attempts. Try again in 15 minutes.'),
  contactLimiter: limiter(60 * 60 * 1000, 5, 'Too many messages sent. Please try again later.'),
  trackLimiter: limiter(60 * 1000, 60, 'Too many requests.'),
};
