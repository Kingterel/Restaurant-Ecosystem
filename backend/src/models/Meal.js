import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, enum: ['Intercontinental', 'Nigerian', 'Grills', 'Pasta', 'Seafood', 'Cocktails', 'Wines', 'Desserts', 'Beverages'], required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String },
  isChefRecommended: { type: Boolean, default: false },
  isMostOrdered: { type: Boolean, default: false },
  isTodaySpecial: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Meal', mealSchema);
