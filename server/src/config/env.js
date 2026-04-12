// server/src/config/env.js
// ─── Single Responsibility: typed, validated env variable access ───────────────
// All process.env reads happen HERE. Never read process.env elsewhere.

const env = {
  port:      parseInt(process.env.PORT || '5000', 10),
  mongoUri:  process.env.MONGO_URI        || 'mongodb://localhost:27017/portfolio',
  clientUrl: process.env.CLIENT_URL       || 'http://localhost:5173',
  nodeEnv:   process.env.NODE_ENV         || 'development',

  email: {
    host:     process.env.EMAIL_HOST     || 'smtp.gmail.com',
    port:     parseInt(process.env.EMAIL_PORT || '587', 10),
    user:     process.env.EMAIL_USER     || '',
    pass:     process.env.EMAIL_PASS     || '',   // use App Password for Gmail
    to:       process.env.EMAIL_TO       || '',   // your personal email
  },
};

// Fail fast in production if critical env vars are missing
if (env.nodeEnv === 'production') {
  const required = ['MONGO_URI', 'EMAIL_USER', 'EMAIL_PASS', 'EMAIL_TO'];
  required.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  });
}

module.exports = env;