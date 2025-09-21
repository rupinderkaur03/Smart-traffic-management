const mongoose = require("mongoose");

// This defines HOW traffic data looks in DB
const TrafficDataSchema = new mongoose.Schema({
  zone: { type: String, required: true },             // e.g. "Central Zone"
  volume: { type: Number, default: 0 },               // vehicles per hour
  commuteTime: { type: Number, default: 0 },          // avg commute time (minutes)
  congestion: { type: String, enum: ["light", "moderate", "heavy"], default: "light" },
  optimization: { type: Number, default: 0 },         // % optimization
  createdAt: { type: Date, default: Date.now }        // when data was logged
});

// Export the model so controllers can use it
module.exports = mongoose.model("TrafficData", TrafficDataSchema);