import dotenv from 'dotenv';
dotenv.config();

import app from './app';

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 Multi-Tenant LMS Backend Server`);
  console.log(`📡 Listening on http://localhost:${PORT}`);
  console.log(`⚙️  Config API:  http://localhost:${PORT}/api/config`);
  console.log(`❤️  Health API:  http://localhost:${PORT}/api/health`);
  console.log(`=========================================`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
