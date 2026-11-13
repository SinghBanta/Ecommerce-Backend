
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({
  path: path.join(__dirname, '../.env')
});

async function mongodbConnect() {
  const MONGO_URL = process.env.MONGODB_URL;

  console.log('MongoDB URL exists:', !!MONGO_URL);

  try {
    if (!MONGO_URL) {
      throw new Error('MONGODB_URL not found in .env file');
    }

    await mongoose.connect(MONGO_URL);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
  }
}

mongodbConnect();
