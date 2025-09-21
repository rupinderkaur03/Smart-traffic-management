const express = require("express");
const { getLatestTraffic, getStats, createTraffic } = require("../controllers/trafficController");

const router = express.Router();

// Dashboard will call these:
router.get("/latest", getLatestTraffic);
router.get("/stats", getStats);

// For inserting new test traffic record
router.post("/", createTraffic);

module.exports = router;