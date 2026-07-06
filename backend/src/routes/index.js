import express from 'express';
import authRoutes from './authRoutes.js';
import mealRoutes from './mealRoutes.js';
import orderRoutes from './orderRoutes.js';
import reservationRoutes from './reservationRoutes.js';
import eventRoutes from './eventRoutes.js';
import riderRoutes from './riderRoutes.js';
import paymentRoutes from './paymentRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/meals', mealRoutes);
router.use('/orders', orderRoutes);
router.use('/reservations', reservationRoutes);
router.use('/events', eventRoutes);
router.use('/riders', riderRoutes);
router.use('/payments', paymentRoutes);

export default router;
