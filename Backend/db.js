const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

let mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/orion_crafts";
let mongoServer = null;

const connectToMongo = async () => {
  try {
    console.log(`🔌 Attempting to connect to MongoDB at: ${mongoURI}`);
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true, 
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 3000 // Try for 3 seconds
    });
    console.log("✅ Connected to MongoDB successfully");
  } catch (error) {
    // If it fails and it's a local uri, fall back to in-memory mongodb
    if (mongoURI.includes('localhost') || mongoURI.includes('127.0.0.1') || !process.env.MONGO_URI) {
      console.warn("⚠️ Local MongoDB connection failed. Starting in-memory MongoDB server as fallback...");
      try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        mongoServer = await MongoMemoryServer.create();
        const fallbackURI = mongoServer.getUri();
        console.log(`🚀 In-memory MongoDB started at: ${fallbackURI}`);
        
        await mongoose.connect(fallbackURI, {
          useNewUrlParser: true,
          useUnifiedTopology: true
        });
        console.log("✅ Connected to in-memory MongoDB successfully");
        mongoURI = fallbackURI;
      } catch (innerError) {
        console.error("❌ Failed to start in-memory MongoDB:", innerError);
        process.exit(1);
      }
    } else {
      console.error("❌ MongoDB connection failed:", error);
      process.exit(1);
    }
  }

  // Seed data if empty
  try {
    const Product = require('./Models/Product');
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log("ℹ️ Database is empty. Seeding initial products...");
      const jsonPath = path.join(__dirname, '../fronted/product.json');
      if (fs.existsSync(jsonPath)) {
        const productsData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
        await Product.insertMany(productsData);
        console.log(`✅ Successfully seeded ${productsData.length} products from product.json`);
      } else {
        console.warn(`⚠️ Seed file not found at ${jsonPath}. Skipping seed.`);
      }
    }
  } catch (seedErr) {
    console.error("❌ Failed to seed database:", seedErr);
  }
};

module.exports = connectToMongo;

