const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');  // ✅ FIXED import
const store = require('../stores/userStore');       // assuming you made this file, otherwise we’ll dummy it

// Get current profile
router.get('/', protect, (req, res) => {
  // if you have a Mongo model, you can query here instead of "store"
  const user = store.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({
    id: user.id,
    name: user.name,
    email: user.email
  });
});

module.exports = router;