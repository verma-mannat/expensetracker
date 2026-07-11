const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<db_password>')) {
    console.error(
      '❌ MONGODB_URI is missing or still has the <db_password> placeholder. ' +
        'Set the real password in backend/.env before starting the server.',
    );
    process.exit(1);
  }

  try {
    // Connect to MongoDB — fail fast (5s) instead of hanging on the default 30s.
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log('✅ MongoDB Connected!');
    console.log('Database:', conn.connection.name);
  } catch (error) {
    console.error('❌ Connection Failed:', error.message);
    console.error(
      'ℹ️  Common causes: wrong password, or your IP is not on the Atlas ' +
        'Network Access allowlist (add your IP or 0.0.0.0/0 for dev).',
    );
    process.exit(1); // Stop the app if DB fails
  }
};

module.exports = { connectDB };