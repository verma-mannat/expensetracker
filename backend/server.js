require('dotenv').config(); // Load .env file first!
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (err) {
  console.warn("Failed to set DNS servers:", err.message);
}

// 🔍 Check if .env is loading
console.log("Mongo URI:", process.env.MONGODB_URI);

const app = require('./src/app');
const { connectDB } = require('./src/config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  // Start Express server
  app.listen(PORT, () => {
    console.log('================================');
    console.log(`🚀 Server started on port ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`💊 Health: http://localhost:${PORT}/health`);
    console.log('================================');
  });
};

startServer();