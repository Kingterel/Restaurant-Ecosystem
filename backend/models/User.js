// backend/models/User.js
import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  line1: { type: String, required: true },
  line2: { type: String },
  city: { type: String, required: true },
  state: { type: String },
  zip: { type: String },
  country: { type: String, required: true },
});

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true }, // hashed password
    role: {
      type: String,
      enum: ['admin', 'driver', 'user'],
      default: 'user',
    },
    savedAddresses: [addressSchema],
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' }],
    loyaltyPoints: { type: Number, default: 0 },
    orderHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
