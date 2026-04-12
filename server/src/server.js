// // server/src/server.js
// // ─── Single Responsibility: starts the HTTP server only ───────────────────────
// // app.js builds the Express app; this file just boots it.

// require('dotenv').config();

// const app       = require('./app');
// const connectDB = require('./config/db');
// const env       = require('./config/env');

// (async () => {
//   // 1. Connect to MongoDB first
//   await connectDB();

//   // 2. Start HTTP server
//   const server = app.listen(env.port, () => {
//     console.log(`✓ Server running on http://localhost:${env.port} [${env.nodeEnv}]`);
//   });

//   // 3. Graceful shutdown on SIGTERM (e.g. from Docker / PM2)
//   process.on('SIGTERM', () => {
//     console.log('SIGTERM received — shutting down gracefully');
//     server.close(() => {
//       console.log('HTTP server closed');
//       process.exit(0);
//     });
//   });
// })();


// server/src/server.js
require('dotenv').config();

const app = require('./app');
const env = require('./config/env');

(async () => {
  console.log('✓ Starting server (no database required)...');

  const server = app.listen(env.port, () => {
    console.log(`✓ Server running on http://localhost:${env.port} [${env.nodeEnv}]`);
  });

  process.on('SIGTERM', () => {
    console.log('SIGTERM received — shutting down gracefully');
    server.close(() => process.exit(0));
  });
})();