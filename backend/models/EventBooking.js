import mongoose from 'mongoose';
import { dbState, inMemoryDb } from '../config/db.js';

const EventBookingSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  userPhone: { type: String, required: true },
  eventType: { type: String, required: true }, // 'Birthdays', 'Engagements', 'Anniversaries', 'Bridal Showers', 'Corporate Events'
  date: { type: String, required: true },
  guestCount: { type: Number, required: true },
  packageSelected: { type: String, required: true }, // 'Gusto Royal', 'Gold Premium', 'Obsidian Gala'
  specialRequests: { type: String, default: "" },
  status: { type: String, enum: ['Pending', 'Approved', 'Cancelled'], default: 'Pending' }
}, { timestamps: true });

const MongooseEventBooking = mongoose.model('EventBooking', EventBookingSchema);

export class EventBookingModel {
  static async find(query = {}) {
    if (!dbState.isInMemory) return await MongooseEventBooking.find(query).sort({ createdAt: -1 });
    
    const filtered = inMemoryDb.eventBookings.filter(eb => {
      for (let key in query) {
        if (eb[key] !== query[key]) return false;
      }
      return true;
    });
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  static async create(data) {
    if (!dbState.isInMemory) return await MongooseEventBooking.create(data);
    const newEB = {
      _id: 'eb_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'Pending',
      ...data
    };
    inMemoryDb.eventBookings.push(newEB);
    return newEB;
  }

  static async findByIdAndUpdate(id, data, options = {}) {
    if (!dbState.isInMemory) return await MongooseEventBooking.findByIdAndUpdate(id, data, { new: true, ...options });
    const idx = inMemoryDb.eventBookings.findIndex(eb => eb._id === id);
    if (idx === -1) return null;
    inMemoryDb.eventBookings[idx] = { ...inMemoryDb.eventBookings[idx], ...data, updatedAt: new Date() };
    return inMemoryDb.eventBookings[idx];
  }
}
