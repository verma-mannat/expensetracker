require('dotenv').config(); // Load .env file first!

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