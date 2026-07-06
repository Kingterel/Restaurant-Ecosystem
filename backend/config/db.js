import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Simple stateful in-memory store for fallback mode
export const inMemoryDb = {
  users: [],
  meals: [],
  orders: [],
  reservations: [],
  eventBookings: []
};

export const dbState = {
  isInMemory: false
};

export async function connectDB() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gusto';
  
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000 // Quick timeout to fallback fast if service is dead
    });
    console.log('✨ [Database] Premium MongoDB Connected successfully.');
    dbState.isInMemory = false;
  } catch (error) {
    console.warn('⚠️ [Database] Connection to MongoDB failed. Entering Luxury In-Memory Fallback Mode.');
    console.warn(`Reason: ${error.message}`);
    dbState.isInMemory = true;
  }
}
