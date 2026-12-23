const router = require('express').Router();
const { body } = require('express-validator');

const { protect, optionalAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { uploadImage, uploadResume } = require('../middleware/upload');
const { loginLimiter, contactLimiter, trackLimiter } = require('../middleware/security');
const crud = require('../controllers/crudFactory');
const auth = require('../controllers/authController');
const profile = require('../controllers/profileController');
const messages = require('../controllers/messageController');
const analytics = require('../controllers/analyticsController');
const M = require('../models');

/** Strip HTML tags from user text (React escapes on render, this keeps stored data clean too). */
const stripTags = (v) => String(v).replace(/<[^>]*>/g, '').trim();

/* ---------------------------------------------------------------- Health */
router.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

/* ------------------------------------------------------------------ Auth */
router.post(
  '/auth/login',
  loginLimiter,
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').isString().isLength({ min: 1, max: 200 }).withMessage('Password required'),
  validate,
  auth.login
);
router.get('/auth/me', protect, auth.me);
router.put(
  '/auth/password',
  protect,
  body('currentPassword').isString().notEmpty(),
  body('newPassword').isString().isLength({ min: 12, max: 200 }).withMessage('New password must be at least 12 characters'),
  validate,
  auth.changePassword
);

/* --------------------------------------------------------------- Profile */
router.get('/profile', profile.get);
router.put('/profile', protect, profile.update);
router.get('/profile/resume', profile.downloadResume); // public, counted
router.post('/profile/resume', protect, (req, res, next) => uploadResume(req, res, (e) => (e ? next(e) : next())), profile.uploadResume);

/* --------------------------------------------------------------- Uploads */
router.post('/uploads', protect, (req, res, next) => uploadImage(req, res, (e) => (e ? next(e) : next())), profile.uploadImage);

/* ---------------------------------------- Content collections (CRUD) ---- */
/** Mount public GET + admin POST/PUT/DELETE for a model. */
function mount(path, Model, options) {
  const c = crud(Model, options);
  router.get(`/${path}`, optionalAuth, c.list);
  router.get(`/${path}/:id`, optionalAuth, c.get);
  router.post(`/${path}`, protect, c.create);
  router.put(`/${path}/:id`, protect, c.update);
  router.delete(`/${path}/:id`, protect, c.remove);
}

mount('projects', M.Project, {
  sort: { featured: -1, order: 1, createdAt: -1 },
  filterable: ['category', 'tech', 'featured'],
  bySlug: true,
});
mount('skills', M.Skill, { sort: { category: 1, order: 1 }, filterable: ['category'] });
mount('experience', M.Experience, { sort: { order: 1 } });
mount('education', M.Education, { sort: { order: 1 } });
mount('certificates', M.Certificate, { sort: { order: 1 } });
mount('testimonials', M.Testimonial, { publicFilter: { published: true }, sort: { order: 1 } });
mount('posts', M.Post, { publicFilter: { published: true }, sort: { createdAt: -1 }, filterable: ['tags'], bySlug: true });

/* -------------------------------------------------------------- Messages */
router.post(
  '/messages',
  contactLimiter,
  body('name').customSanitizer(stripTags).isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('email').isEmail().withMessage('Valid email required').isLength({ max: 200 }).normalizeEmail(),
  body('subject').optional({ values: 'falsy' }).customSanitizer(stripTags).isLength({ max: 200 }).withMessage('Subject too long'),
  body('message').customSanitizer(stripTags).isLength({ min: 10, max: 5000 }).withMessage('Message must be 10-5000 characters'),
  validate,
  messages.create
);
router.get('/messages', protect, messages.list);
router.patch('/messages/:id/read', protect, messages.setRead);
router.delete('/messages/:id', protect, messages.remove);

/* ------------------------------------------------------------- Analytics */
router.post('/analytics/view', trackLimiter, analytics.trackView);
router.post('/analytics/projects/:id/view', trackLimiter, analytics.trackProjectView);
router.get('/analytics/summary', protect, analytics.summary);

module.exports = router;
