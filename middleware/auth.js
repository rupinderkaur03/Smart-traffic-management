const jwt = require('jsonwebtoken');
const User = require('../src/models/User'); // adjust path if needed

async function protect(req, res, next){
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ status: 'error', message: 'Not authorized, token missing' });
  }
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // attach user id to req; do NOT attach full user with sensitive fields
    req.user = { id: decoded.id, role: decoded.role };
    return next();
  } catch (err) {
    return res.status(401).json({ status: 'error', message: 'Token invalid or expired' });
  }
}

function authorize(...roles){
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ status:'error', message:'Not authenticated' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ status:'error', message:'Forbidden' });
    next();
  };
}

module.exports = { protect, authorize };