// server/src/middleware/errorHandler.js
// ─── Single Responsibility: centralised Express error handling ────────────────
// Every unhandled error in any route/controller lands here.

const env = require('../config/env');

/**
 * Global Express error handler.
 * Must have 4 parameters — Express detects it by arity.
 *
 * @param {Error}            err
 * @param {import('express').Request}  req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  // Log full stack in development
  if (env.nodeEnv === 'development') {
    console.error('[Error]', err.stack);
  } else {
    console.error('[Error]', err.message);
  }

  // Mongoose validation errors → 400
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, errors: messages });
  }

  // Duplicate key (MongoDB) → 409
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'Duplicate entry.' });
  }

  // Default → 500
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: env.nodeEnv === 'production' ? 'Internal server error.' : err.message,
  });
}

module.exports = errorHandler;