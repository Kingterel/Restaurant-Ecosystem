import mongoose from 'mongoose';
import { dbState, inMemoryDb } from '../config/db.js';

const ReservationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  userPhone: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  guestCount: { type: Number, required: true },
  seatingArea: { type: String, required: true }, // 'Indoor Fine-Dining', 'Outdoor Garden Terrace', 'VIP Wine Room'
  specialRequests: { type: String, default: "" },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Confirmed' }
}, { timestamps: true });

const MongooseReservation = mongoose.model('Reservation', ReservationSchema);

export class ReservationModel {
  static async find(query = {}) {
    if (!dbState.isInMemory) return await MongooseReservation.find(query).sort({ createdAt: -1 });
    
    const filtered = inMemoryDb.reservations.filter(res => {
      for (let key in query) {
        if (res[key] !== query[key]) return false;
      }
      return true;
    });
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  static async create(data) {
    if (!dbState.isInMemory) return await MongooseReservation.create(data);
    const newRes = {
      _id: 'res_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'Confirmed', // Automatically confirm for premium instant experience
      ...data
    };
    inMemoryDb.reservations.push(newRes);
    return newRes;
  }

  static async findByIdAndUpdate(id, data, options = {}) {
    if (!dbState.isInMemory) return await MongooseReservation.findByIdAndUpdate(id, data, { new: true, ...options });
    const idx = inMemoryDb.reservations.findIndex(res => res._id === id);
    if (idx === -1) return null;
    inMemoryDb.reservations[idx] = { ...inMemoryDb.reservations[idx], ...data, updatedAt: new Date() };
    return inMemoryDb.reservations[idx];
  }
}
