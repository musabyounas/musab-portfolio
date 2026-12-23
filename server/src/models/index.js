const mongoose = require('mongoose');
const { Schema } = mongoose;

const opts = { timestamps: true };

/** URL-friendly slug from a title. */
const slugify = (s) =>
  String(s)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/* ---------------------------------------------------------------- Admin */
const Admin = mongoose.model(
  'Admin',
  new Schema(
    {
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      passwordHash: { type: String, required: true, select: false },
    },
    opts
  )
);

/* -------------------------------------------------------------- Profile */
// Singleton document: one profile for the whole site.
const socialSchema = new Schema(
  {
    key: { type: String, required: true }, // github | linkedin | instagram | x | tiktok | whatsapp | email
    label: String,
    url: { type: String, default: '' }, // empty = icon shown but not clickable
  },
  { _id: false }
);

const Profile = mongoose.model(
  'Profile',
  new Schema(
    {
      name: { type: String, required: true },
      title: { type: String, default: '' },
      roles: [String], // rotating hero text
      summary: { type: String, default: '' },
      about: { type: String, default: '' },
      location: String,
      email: String,
      phone: String,
      whatsapp: String, // digits only, international format e.g. 923341686292
      avatarUrl: { type: String, default: '' },
      resumeUrl: { type: String, default: '' },
      resumeDownloads: { type: Number, default: 0 },
      socials: [socialSchema],
      services: [{ title: String, description: String, _id: false }],
      stats: [{ label: String, value: String, _id: false }],
      seo: {
        title: String,
        description: String,
        ogImage: String,
      },
    },
    opts
  )
);

/* -------------------------------------------------------------- Project */
const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    summary: { type: String, default: '' },
    description: { type: String, default: '' },
    category: { type: String, default: 'General', index: true }, // e.g. ERPNext, MERN, Frontend
    tech: [String],
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    images: [String],
    featured: { type: Boolean, default: false },
    isPlaceholder: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  opts
);
projectSchema.pre('validate', async function (next) {
  if (!this.slug && this.title) {
    let base = slugify(this.title) || 'project';
    let slug = base;
    let n = 1;
    // eslint-disable-next-line no-await-in-loop
    while (await this.constructor.exists({ slug, _id: { $ne: this._id } })) slug = `${base}-${++n}`;
    this.slug = slug;
  }
  next();
});
const Project = mongoose.model('Project', projectSchema);

/* ---------------------------------------------------------------- Skill */
const Skill = mongoose.model(
  'Skill',
  new Schema(
    {
      name: { type: String, required: true, trim: true },
      category: { type: String, default: 'General' }, // Frontend | Backend | Database | Tools | Soft
      level: { type: Number, min: 0, max: 100 }, // optional: only skills with a level get a progress bar
      icon: String,
      order: { type: Number, default: 0 },
    },
    opts
  )
);

/* ----------------------------------------------------------- Experience */
const Experience = mongoose.model(
  'Experience',
  new Schema(
    {
      role: { type: String, required: true },
      company: { type: String, required: true },
      location: String,
      startDate: String, // free text, e.g. "June 2025"
      endDate: String, // free text, e.g. "2026"
      current: { type: Boolean, default: false },
      bullets: [String],
      tech: [String],
      order: { type: Number, default: 0 },
    },
    opts
  )
);

/* ------------------------------------------------------------ Education */
const Education = mongoose.model(
  'Education',
  new Schema(
    {
      degree: { type: String, required: true },
      institution: String,
      field: String,
      startYear: String,
      endYear: String,
      current: { type: Boolean, default: false },
      description: String,
      order: { type: Number, default: 0 },
    },
    opts
  )
);

/* ---------------------------------------------------------- Certificate */
const Certificate = mongoose.model(
  'Certificate',
  new Schema(
    {
      title: { type: String, required: true },
      issuer: String,
      date: String,
      description: String,
      imageUrl: { type: String, default: '' }, // shown in the "View Certificate" modal
      credentialUrl: { type: String, default: '' },
      order: { type: Number, default: 0 },
    },
    opts
  )
);

/* ---------------------------------------------------------- Testimonial */
const Testimonial = mongoose.model(
  'Testimonial',
  new Schema(
    {
      name: { type: String, required: true },
      role: String,
      company: String,
      quote: { type: String, required: true },
      avatarUrl: String,
      isPlaceholder: { type: Boolean, default: false },
      published: { type: Boolean, default: true },
      order: { type: Number, default: 0 },
    },
    opts
  )
);

/* -------------------------------------------------------------- Message */
const Message = mongoose.model(
  'Message',
  new Schema(
    {
      name: { type: String, required: true, maxlength: 100 },
      email: { type: String, required: true, maxlength: 200 },
      subject: { type: String, default: '', maxlength: 200 },
      message: { type: String, required: true, maxlength: 5000 },
      read: { type: Boolean, default: false },
      emailed: { type: Boolean, default: false },
    },
    opts
  )
);

/* ----------------------------------------------- Post (Learning Journey) */
const postSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true, index: true },
    excerpt: String,
    content: { type: String, default: '' },
    tags: [String],
    coverUrl: String,
    published: { type: Boolean, default: false },
  },
  opts
);
postSchema.pre('validate', async function (next) {
  if (!this.slug && this.title) {
    let base = slugify(this.title) || 'post';
    let slug = base;
    let n = 1;
    // eslint-disable-next-line no-await-in-loop
    while (await this.constructor.exists({ slug, _id: { $ne: this._id } })) slug = `${base}-${++n}`;
    this.slug = slug;
  }
  next();
});
const Post = mongoose.model('Post', postSchema);

/* ----------------------------------------------------------------- Stat */
// One document per day: powers the "total views" analytics.
const Stat = mongoose.model(
  'Stat',
  new Schema({
    date: { type: String, required: true, unique: true }, // YYYY-MM-DD (UTC)
    views: { type: Number, default: 0 },
  })
);

module.exports = {
  Admin, Profile, Project, Skill, Experience, Education,
  Certificate, Testimonial, Message, Post, Stat, slugify,
};
