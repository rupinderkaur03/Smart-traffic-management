const express = require("express");
const router = express.Router();

// Example route
router.get("/", (req, res) => {
  res.json({ message: "Analytics endpoint placeholder" });
});

module.exports = router;
