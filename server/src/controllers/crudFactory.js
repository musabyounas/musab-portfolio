const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

// Fields an admin must never set through the API (managed by the server).
const LOCKED = ['_id', '__v', 'createdAt', 'updatedAt', 'views'];

/**
 * Generic CRUD controller for a Mongoose model.
 *
 * options.publicFilter  Mongo filter applied for anonymous visitors (e.g. { published: true }).
 *                       Logged-in admins see everything.
 * options.sort          Default sort.
 * options.filterable    Query-string fields that may be used as exact-match filters.
 * options.bySlug        Allow lookup by slug as well as by id.
 */
module.exports = (Model, options = {}) => {
  const { publicFilter = {}, sort = { order: 1, createdAt: 1 }, filterable = [], bySlug = false } = options;

  const strip = (body) => {
    const data = { ...body };
    LOCKED.forEach((k) => delete data[k]);
    return data;
  };

  const find = async (req) => {
    const { id } = req.params;
    const filter = req.admin ? {} : publicFilter;
    if (mongoose.isValidObjectId(id)) return Model.findOne({ _id: id, ...filter });
    if (bySlug) return Model.findOne({ slug: String(id), ...filter });
    return null;
  };

  return {
    list: asyncHandler(async (req, res) => {
      const filter = { ...(req.admin ? {} : publicFilter) };
      for (const key of filterable) {
        const v = req.query[key];
        if (typeof v !== 'string' || !v) continue;
        // booleans arrive as strings; arrays (tech) match when they contain the value
        filter[key] = v === 'true' ? true : v === 'false' ? false : v;
      }
      res.json(await Model.find(filter).sort(sort).lean());
    }),

    get: asyncHandler(async (req, res) => {
      const doc = await find(req);
      if (!doc) throw new AppError('Not found', 404);
      res.json(doc);
    }),

    create: asyncHandler(async (req, res) => {
      const doc = await Model.create(strip(req.body));
      res.status(201).json(doc);
    }),

    update: asyncHandler(async (req, res) => {
      const doc = await Model.findById(req.params.id);
      if (!doc) throw new AppError('Not found', 404);
      doc.set(strip(req.body));
      await doc.save(); // runs validators and slug hooks
      res.json(doc);
    }),

    remove: asyncHandler(async (req, res) => {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) throw new AppError('Not found', 404);
      res.json({ message: 'Deleted' });
    }),
  };
};
