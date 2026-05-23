import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    meal: { type: mongoose.Schema.Types.ObjectId, ref: 'Meal', required: true },
    quantity: { type: Number, default: 1 },
    price: { type: Number, required: true },
  }],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Pending',
  },
  deliveryType: { type: String, enum: ['Delivery', 'Pickup'], default: 'Delivery' },
  address: { type: String }, // for delivery
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Order', orderSchema);
