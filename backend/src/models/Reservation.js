// backend/src/models/Reservation.js
import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true }, // e.g., '19:30'
  guests: { type: Number, required: true, min: 1 },
  indoor: { type: Boolean, default: true },
  specialRequests: { type: String },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
}, { timestamps: true });

export default mongoose.model('Reservation', reservationSchema);
