import mongoose from 'mongoose';
import { dbState, inMemoryDb } from '../config/db.js';

const MealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, default: 4.8 },
  prepTime: { type: String, default: "25-35 mins" },
  isChefSpecial: { type: Boolean, default: false },
  isTodaySpecial: { type: Boolean, default: false },
  ordersCount: { type: Number, default: 0 }
}, { timestamps: true });

const MongooseMeal = mongoose.model('Meal', MealSchema);

// In-Memory operations fallback wrapper
export class MealModel {
  static async find(query = {}) {
    if (!dbState.isInMemory) return await MongooseMeal.find(query);
    
    return inMemoryDb.meals.filter(meal => {
      for (let key in query) {
        if (meal[key] !== query[key]) return false;
      }
      return true;
    });
  }

  static async findById(id) {
    if (!dbState.isInMemory) return await MongooseMeal.findById(id);
    return inMemoryDb.meals.find(meal => meal._id === id || meal.id === id);
  }

  static async create(data) {
    if (!dbState.isInMemory) return await MongooseMeal.create(data);
    const newMeal = {
      _id: 'meal_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...data
    };
    inMemoryDb.meals.push(newMeal);
    return newMeal;
  }

  static async findByIdAndUpdate(id, data, options = {}) {
    if (!dbState.isInMemory) return await MongooseMeal.findByIdAndUpdate(id, data, { new: true, ...options });
    const idx = inMemoryDb.meals.findIndex(meal => meal._id === id);
    if (idx === -1) return null;
    inMemoryDb.meals[idx] = { ...inMemoryDb.meals[idx], ...data, updatedAt: new Date() };
    return inMemoryDb.meals[idx];
  }

  static async findByIdAndDelete(id) {
    if (!dbState.isInMemory) return await MongooseMeal.findByIdAndDelete(id);
    const idx = inMemoryDb.meals.findIndex(meal => meal._id === id);
    if (idx === -1) return null;
    const deleted = inMemoryDb.meals[idx];
    inMemoryDb.meals.splice(idx, 1);
    return deleted;
  }
}
