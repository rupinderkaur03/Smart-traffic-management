const express = require('express');
const router = express.Router();
const store = require('../stores/itemStore');   // dummy store
const { protect } = require('../middleware/auth'); // fixed import

// Get all items
router.get('/', (req, res) => res.json(store.getAll()));

// Get one item
router.get('/:id', (req, res) => res.json(store.getById(req.params.id) || {}));

// Create new item
router.post('/', protect, (req, res) => {
  const item = store.create(req.body);
  res.status(201).json(item);
});

// Update item
router.put('/:id', protect, (req, res) => {
  const updated = store.update(req.params.id, req.body);
  res.json(updated || {});
});

// Delete item
router.delete('/:id', protect, (req, res) => {
  const ok = store.remove(req.params.id);
  res.json({ success: ok });
});

module.exports = router;