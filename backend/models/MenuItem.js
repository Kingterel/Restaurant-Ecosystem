// backend/models/MenuItem.js
import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    imageUrl: { type: String },
    ratings: { type: Number, default: 0 },
    isChefRecommended: { type: Boolean, default: false },
    isMostOrdered: { type: Boolean, default: false },
    prepTime: { type: Number }, // minutes
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('MenuItem', menuItemSchema);
