const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error');
const { mongoSanitize, apiLimiter } = require('./middleware/security');
const { UPLOAD_DIR } = require('./middleware/upload');

const app = express();

// Needed on Render/Railway so rate limiting sees the real client IP.
app.set('trust proxy', 1);

app.use(
  helmet({
    // Uploaded images are loaded by the frontend on a different origin.
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim().replace(/\/$/, ''))
  .filter(Boolean);

// Live Vercel portfolio ko hamesha allow rakhein
if (!allowedOrigins.includes('https://musab-portfolio-ten.vercel.app')) {
  allowedOrigins.push('https://musab-portfolio-ten.vercel.app');
}

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      console.error('CORS blocked origin:', origin, 'Allowed:', allowedOrigins);
      return cb(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  })
);


app.use(express.json({ limit: '100kb' }));
app.use(mongoSanitize);

// Uploaded files. nosniff stops browsers from guessing a dangerous content type.
app.use(
  '/uploads',
  express.static(UPLOAD_DIR, {
    maxAge: '7d',
    index: false,
    setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
  })
);

app.use('/api', apiLimiter, routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
