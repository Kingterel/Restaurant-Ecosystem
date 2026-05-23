import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    time: { type: String }, // e.g., '18:00'
    packageType: { type: String, enum: ['Birthday', 'Engagement', 'Anniversary', 'Corporate', 'Bridal Shower'], required: true },
    price: { type: Number, required: true },
    location: { type: String },
    images: [{ type: String }], // optional image URLs
  },
  { timestamps: true }
);

export default mongoose.model('Event', eventSchema);
