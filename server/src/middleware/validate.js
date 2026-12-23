const { validationResult } = require('express-validator');

/** Run after express-validator chains: respond 422 with the first error per field. */
module.exports = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  const errors = {};
  for (const e of result.array()) if (!errors[e.path]) errors[e.path] = e.msg;
  return res.status(422).json({ message: 'Validation failed', errors });
};
