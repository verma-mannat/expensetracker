const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('✅ MongoDB Connected!');
    console.log('Database:', conn.connection.name);

  } catch (error) {
    console.error('❌ Connection Failed:', error.message);
    process.exit(1); // Stop the app if DB fails
  }
};

module.exports = { connectDB };