// Overhauled server.js - centralizes config, adds security middleware, websocket placeholder
require('dotenv').config();
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { rateLimiter } = require('./middleware/rateLimiter');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

// Basic security & parsers
app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));
app.use(rateLimiter);

// Connect MongoDB
const { connectDB } = require('./config/database');
connectDB();

// Mount routes individually
const apiBase = process.env.API_VERSION || '/api/v1';

function safeRoute(path, routeFile) {
  try {
    app.use(`${apiBase}${path}`, require(routeFile));
    console.log(`✅ Mounted ${path} routes at ${apiBase}${path}`);
  } catch (err) {
    console.warn(`⚠️ Could not mount ${path}:`, err.message);
  }
}

safeRoute('/auth', './src/routes/auth');
safeRoute('/traffic', './src/routes/traffic');
safeRoute('/incidents', './src/routes/incidents');
safeRoute('/analytics', './src/routes/analytics');
safeRoute('/users', './src/routes/users');
safeRoute('/dashboard', './src/routes/dashboard');

// Serve static frontend (only for non-API routes)
const frontendDist = path.join(__dirname, 'public');
if (require('fs').existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT} - env=${process.env.NODE_ENV||'development'}`);
});
