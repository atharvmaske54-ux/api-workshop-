const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✓ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);

    if (error.message.includes('querySrv ECONNREFUSED')) {
      console.error('\nAtlas SRV lookup failed. Possible causes:');
      console.error('- your network/DNS cannot resolve the Atlas host');
      console.error('- your current IP is not allowed in Atlas network access');
      console.error('- the cluster host or Atlas connection string is incorrect');
      console.error('\nFix: Check your MongoDB Atlas Network Access settings and MONGO_URI.\n');
    }
  }
};

module.exports = connectDB;
