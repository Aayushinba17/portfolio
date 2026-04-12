// server/src/app.js
// ─── Express application factory ─────────────────────────────────────────────
// SRP: sets up middleware + routes.  server.js handles the HTTP server startup.

const express       = require('express');
const cors          = require('cors');
const helmet        = require('helmet');
const rateLimit     = require('express-rate-limit');
const errorHandler  = require('./middleware/errorHandler');
const contactRoutes = require('./routes/contactRoutes');
const env           = require('./config/env');

const app = express();

// ─── Security headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ─────────────────────────────────────────────────────────────────────
app.use(cors({
  origin:      env.clientUrl,
  methods:     ['GET', 'POST'],
  credentials: true,
}));

// ─── Body parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));  // reject oversized payloads

// ─── Rate limiting  (SRP: contact endpoint guard) ─────────────────────────────
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max:      10,              // max 10 contact submissions per IP per window
  message:  { success: false, message: 'Too many requests — please try again later.' },
  standardHeaders: true,
  legacyHeaders:   false,
});

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/contact', contactLimiter, contactRoutes);

// Health check
app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', env: env.nodeEnv })
);

// 404 catch-all
app.use((_req, res) =>
  res.status(404).json({ success: false, message: 'Route not found.' })
);

// ─── Global error handler (must be last) ──────────────────────────────────────
app.use(errorHandler);

module.exports = app;