import Reservation from '../models/Reservation.js';

// @desc    Create a new table reservation
// @route   POST /api/reservations
// @access  Private
export const createReservation = async (req, res, next) => {
  try {
    const { date, time, guests, indoor, specialRequests } = req.body;

    const reservation = await Reservation.create({
      user: req.user._id,
      date,
      time,
      guests,
      indoor,
      specialRequests,
    });

    res.status(201).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user reservations
// @route   GET /api/reservations/myreservations
// @access  Private
export const getUserReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id });
    res.json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Staff
export const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({}).populate('user', 'name email');
    res.json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id/status
// @access  Private/Staff
export const updateReservationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    reservation.status = status;
    const updatedReservation = await reservation.save();

    res.json({ success: true, data: updatedReservation });
  } catch (error) {
    next(error);
  }
};
