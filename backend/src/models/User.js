// backend/src/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin', 'staff'], default: 'customer' },
  addresses: [{
    label: String,
    line1: String,
    line2: String,
    city: String,
    state: String,
    zip: String,
    country: String,
  }],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Meal' }],
  loyaltyPoints: { type: Number, default: 0 },
}, { timestamps: true });

// password hash middleware
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', UserSchema);
