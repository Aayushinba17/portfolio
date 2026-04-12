// server/src/config/db.js
// ─── Single Responsibility: Mongoose connection only ──────────────────────────

const mongoose = require('mongoose');
const env      = require('./env');

async function connectDB() {
  try {
    await mongoose.connect(env.mongoUri, {
      useNewUrlParser:    true,
      useUnifiedTopology: true,
    });
    console.log(`✓ MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error('✗ MongoDB connection failed:', err.message);
    process.exit(1); // crash fast — let process manager restart
  }
}

module.exports = connectDB;