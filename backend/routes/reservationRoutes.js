import express from 'express';
import { ReservationModel } from '../models/Reservation.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all reservations (Admin view)
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const reservations = await ReservationModel.find({});
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving reservations.' });
  }
});

// Get user specific reservations
router.get('/user', verifyToken, async (req, res) => {
  try {
    const reservations = await ReservationModel.find({ userId: req.user._id });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving user reservations.' });
  }
});

// Place table reservation
router.post('/', verifyToken, async (req, res) => {
  const { date, time, guestCount, seatingArea, specialRequests } = req.body;
  try {
    if (!date || !time || !guestCount || !seatingArea) {
      return res.status(400).json({ message: 'Please provide date, time, guests count, and seating area.' });
    }

    const newRes = await ReservationModel.create({
      userId: req.user._id,
      userName: req.user.name,
      userEmail: req.user.email,
      userPhone: req.user.phone || "+2348000000000",
      date,
      time,
      guestCount: Number(guestCount),
      seatingArea,
      specialRequests: specialRequests || "",
      status: 'Confirmed' // Standard confirmation for premium instant validation
    });

    res.status(201).json({
      message: 'Reservation booked successfully',
      reservation: newRes
    });
  } catch (error) {
    console.error('Reservation booking error:', error);
    res.status(500).json({ message: 'Error booking table.' });
  }
});

// Approve / Cancel Reservation
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const { status } = req.body;
  try {
    if (!status) return res.status(400).json({ message: 'Status is required' });
    
    const updated = await ReservationModel.findByIdAndUpdate(req.params.id, { status });
    if (!updated) return res.status(404).json({ message: 'Reservation not found.' });
    
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating reservation.' });
  }
});

export default router;
