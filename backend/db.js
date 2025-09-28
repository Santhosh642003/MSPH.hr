const mongoose = require('mongoose');

let _connected = false;

async function connect(uri, options = {}) {
  if (!uri) {
    console.warn('No MONGO_URI provided, skipping MongoDB connection');
    _connected = false;
    return;
  }

  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, ...options });
    _connected = true;
    console.log('✅ MongoDB connected');
  } catch (err) {
    _connected = false;
    console.warn('❌ MongoDB connection failed. The server will continue running without DB.');
    // Log concise error to help debugging but avoid full stacktrace noise
    console.warn(err.message || err);
  }
}

function isConnected() {
  return _connected === true;
}

module.exports = { connect, isConnected, mongoose };
