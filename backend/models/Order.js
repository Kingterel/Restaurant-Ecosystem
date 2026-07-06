import mongoose from 'mongoose';
import { dbState, inMemoryDb } from '../config/db.js';

const OrderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userName: { type: String, default: "Guest User" },
  items: [{
    mealId: { type: String, required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  }],
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { type: String, enum: ['Preparing', 'Ready', 'Out for Delivery', 'Delivered'], default: 'Preparing' },
  deliveryAddress: { type: String, required: true },
  deliveryZone: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  paymentStatus: { type: String, default: "Paid" },
  riderName: { type: String, default: "" },
  riderPhone: { type: String, default: "" },
  riderProgress: { type: Number, default: 0 }, // 0 to 100 for tracking animation
  orderNumber: { type: String, required: true }
}, { timestamps: true });

const MongooseOrder = mongoose.model('Order', OrderSchema);

export class OrderModel {
  static async find(query = {}) {
    if (!dbState.isInMemory) return await MongooseOrder.find(query).sort({ createdAt: -1 });
    
    // Sort in-memory by createdAt descending
    const filtered = inMemoryDb.orders.filter(order => {
      for (let key in query) {
        if (order[key] !== query[key]) return false;
      }
      return true;
    });
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  static async findById(id) {
    if (!dbState.isInMemory) return await MongooseOrder.findById(id);
    return inMemoryDb.orders.find(order => order._id === id || order.id === id);
  }

  static async create(data) {
    if (!dbState.isInMemory) return await MongooseOrder.create(data);
    const newOrder = {
      _id: 'order_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'Preparing',
      paymentStatus: 'Paid',
      riderName: "",
      riderPhone: "",
      riderProgress: 0,
      ...data
    };
    inMemoryDb.orders.push(newOrder);
    return newOrder;
  }

  static async findByIdAndUpdate(id, data, options = {}) {
    if (!dbState.isInMemory) return await MongooseOrder.findByIdAndUpdate(id, data, { new: true, ...options });
    const idx = inMemoryDb.orders.findIndex(order => order._id === id);
    if (idx === -1) return null;
    inMemoryDb.orders[idx] = { ...inMemoryDb.orders[idx], ...data, updatedAt: new Date() };
    return inMemoryDb.orders[idx];
  }
}
