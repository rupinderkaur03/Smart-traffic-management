const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_traffic_management';

  try {
    await mongoose.connect(uri); // no extra options needed in v6+
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    // In dev, don’t kill the process — just keep server running
    // In production, you may want process.exit(1)
  }
}

module.exports = { connectDB };
