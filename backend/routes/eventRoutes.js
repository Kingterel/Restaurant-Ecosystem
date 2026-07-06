import express from 'express';
import { EventBookingModel } from '../models/EventBooking.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all event bookings (Admin view)
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const events = await EventBookingModel.find({});
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving event inquiries.' });
  }
});

// Submit event booking inquiry
router.post('/', async (req, res) => {
  const { userName, userEmail, userPhone, eventType, date, guestCount, packageSelected, specialRequests } = req.body;
  try {
    if (!userName || !userEmail || !userPhone || !eventType || !date || !guestCount || !packageSelected) {
      return res.status(400).json({ message: 'All booking fields are required.' });
    }

    const newEvent = await EventBookingModel.create({
      userName,
      userEmail,
      userPhone,
      eventType,
      date,
      guestCount: Number(guestCount),
      packageSelected,
      specialRequests: specialRequests || "",
      status: 'Pending'
    });

    res.status(201).json({
      message: 'Event booking request received. A luxury coordinator will contact you shortly.',
      event: newEvent
    });
  } catch (error) {
    console.error('Event booking error:', error);
    res.status(500).json({ message: 'Error booking event.' });
  }
});

// Admin: Approve / Cancel Event Inquiry
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const { status } = req.body;
  try {
    if (!status) return res.status(400).json({ message: 'Status is required' });
    
    const updated = await EventBookingModel.findByIdAndUpdate(req.params.id, { status });
    if (!updated) return res.status(404).json({ message: 'Event booking not found.' });
    
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating event status.' });
  }
});

export default router;
