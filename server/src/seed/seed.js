/**
 * Seed the database from Muhammad Musab's CV.
 *
 *   npm run seed          fill empty collections, create the admin if missing
 *   npm run seed:reset    wipe content collections first, then re-seed
 *
 * Messages, analytics and uploaded files are never touched by --reset.
 * Everything below comes from the CV (or details Musab gave directly);
 * anything not in the CV is flagged isPlaceholder so it can be replaced in /admin.
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '..', '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const M = require('../models');
const { profile, skills, experience, education, projects, certificates, testimonials } = require('./data');

const reset = process.argv.includes('--reset');

async function run() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set (copy .env.example to .env)');
  await mongoose.connect(process.env.MONGODB_URI);

  const collections = [
    [M.Profile, [profile]], [M.Skill, skills], [M.Experience, experience], [M.Education, education],
    [M.Project, projects], [M.Certificate, certificates], [M.Testimonial, testimonials],
  ];

  for (const [Model, docs] of collections) {
    if (reset) await Model.deleteMany({});
    if ((await Model.estimatedDocumentCount()) > 0) {
      console.log(`skip   ${Model.modelName} (already has data; use --reset to replace)`);
      continue;
    }
    for (const d of docs) await Model.create(d); // create() so slug hooks run
    console.log(`seeded ${Model.modelName} (${docs.length})`);
  }

  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.log('skip   Admin (set ADMIN_EMAIL and ADMIN_PASSWORD in .env)');
  } else if (ADMIN_PASSWORD.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters');
  } else if (await M.Admin.exists({ email: ADMIN_EMAIL.toLowerCase() })) {
    console.log('skip   Admin (already exists)');
  } else {
    await M.Admin.create({ email: ADMIN_EMAIL, passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12) });
    console.log(`seeded Admin (${ADMIN_EMAIL})`);
  }
}

run()
  .then(() => mongoose.disconnect())
  .catch(async (e) => { console.error('Seed failed:', e.message); await mongoose.disconnect(); process.exit(1); });
