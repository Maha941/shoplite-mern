const mongoose = require('mongoose');

/**
 * Establishes a connection to MongoDB Atlas using Mongoose.
 * Skips connection gracefully if MONGO_URI is missing or still uses template placeholders.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri || uri.includes('<username>') || uri.includes('<password>')) {
    console.warn(
      'MongoDB URI is not configured with real credentials yet. Update server/.env to connect to MongoDB Atlas.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
