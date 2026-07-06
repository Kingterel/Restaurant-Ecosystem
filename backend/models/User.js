import mongoose from 'mongoose';
import { dbState, inMemoryDb } from '../config/db.js';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, default: "" },
  isAdmin: { type: Boolean, default: false },
  loyaltyPoints: { type: Number, default: 120 }, // Pre-seed some points for loyalty club
  savedAddresses: [{ type: String }],
  favorites: [{ type: String }] // Meal IDs
}, { timestamps: true });

const MongooseUser = mongoose.model('User', UserSchema);

export class UserModel {
  static async findOne(query = {}) {
    if (!dbState.isInMemory) return await MongooseUser.findOne(query);
    
    return inMemoryDb.users.find(user => {
      for (let key in query) {
        if (user[key] !== query[key]) return false;
      }
      return true;
    });
  }

  static async findById(id) {
    if (!dbState.isInMemory) return await MongooseUser.findById(id);
    return inMemoryDb.users.find(user => user._id === id || user.id === id);
  }

  static async create(data) {
    if (!dbState.isInMemory) return await MongooseUser.create(data);
    const newUser = {
      _id: 'user_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      loyaltyPoints: 120,
      savedAddresses: [],
      favorites: [],
      isAdmin: false,
      ...data
    };
    inMemoryDb.users.push(newUser);
    return newUser;
  }

  static async findByIdAndUpdate(id, data, options = {}) {
    if (!dbState.isInMemory) return await MongooseUser.findByIdAndUpdate(id, data, { new: true, ...options });
    const idx = inMemoryDb.users.findIndex(user => user._id === id);
    if (idx === -1) return null;
    inMemoryDb.users[idx] = { ...inMemoryDb.users[idx], ...data, updatedAt: new Date() };
    return inMemoryDb.users[idx];
  }
}
