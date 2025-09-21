// src/controllers/trafficController.js
const getLatestTraffic = async (req, res) => {
  try {
    // TEMP: just send back mock data to test
    res.json({
      success: true,
      message: "Latest traffic data",
      data: [
        { location: "Intersection A", status: "Heavy", timestamp: new Date() },
        { location: "Intersection B", status: "Moderate", timestamp: new Date() },
      ],
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

const getStats = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Traffic stats summary",
      stats: {
        totalVehicles: 12345,
        avgSpeed: 45,
        congestionLevel: "Moderate",
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

const createTraffic = async (req, res) => {
  try {
    const { location, status } = req.body;
    res.json({
      success: true,
      message: "Traffic record created (mock)",
      record: {
        location,
        status,
        timestamp: new Date(),
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

module.exports = { getLatestTraffic, getStats, createTraffic };
