const rateLimit = require('express-rate-limit');

// Get values from .env or use defaults
const windowMinutes = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '15', 10);
const maxRequests = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10);

// Make sure the window is within safe bounds
const safeWindowMs = Math.min(
  Math.max(windowMinutes * 60 * 1000, 1), // at least 1 ms
  2147483647 // max safe value (about 24.8 days)
);

const rateLimiter = rateLimit({
  windowMs: safeWindowMs,        // time window in ms
  max: maxRequests,              // max requests per IP in window
  standardHeaders: true,         // send rate limit info in headers
  legacyHeaders: false,          // disable deprecated headers
  message: "Too many requests, please try again later."
});

module.exports = { rateLimiter };
