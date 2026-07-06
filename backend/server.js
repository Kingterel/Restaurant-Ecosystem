import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { seedDatabase } from './data/seedData.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import mealRoutes from './routes/mealRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import eventRoutes from './routes/eventRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Setup Middlewares
app.use(cors());
app.use(express.json());

// Wire API Routes
app.use('/api/auth', authRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/events', eventRoutes);

// Base Route
app.get('/', (req, res) => {
  res.json({
    message: '✨ Welcome to the Premium Gusto Luxury Restaurant API',
    status: 'online',
    version: '1.0.0',
    location: 'Abuja, Nigeria'
  });
});

// Start Server and Database Layer
async function startServer() {
  await connectDB();
  await seedDatabase();
  
  app.listen(PORT, () => {
    console.log(`🚀 [Server] Running in luxury mode on http://localhost:${PORT}`);
  });
}

startServer();
