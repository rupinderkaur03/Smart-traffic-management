const express = require("express");
const router = express.Router();

// Dummy in-memory incidents list
let incidents = [];

// GET all active incidents
router.get("/active", (req, res) => {
  res.json({
    status: "success",
    count: incidents.length,
    data: incidents
  });
});

// POST a new incident
router.post("/", (req, res) => {
  const { title, description, location } = req.body;
  const newIncident = {
    id: Date.now().toString(),
    title,
    description,
    location,
    status: "active",
    reportedAt: new Date()
  };
  incidents.push(newIncident);

  res.status(201).json({
    status: "success",
    message: "Incident reported",
    data: newIncident
  });
});

// PUT resolve an incident
router.put("/:id/resolve", (req, res) => {
  const { id } = req.params;
  const incident = incidents.find((i) => i.id === id);

  if (!incident) {
    return res.status(404).json({ status: "error", message: "Incident not found" });
  }

  incident.status = "resolved";
  res.json({ status: "success", message: "Incident resolved", data: incident });
});

module.exports = router;