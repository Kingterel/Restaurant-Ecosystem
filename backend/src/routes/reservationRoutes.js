import express from 'express';
import { createReservation, getUserReservations, getReservations, updateReservationStatus } from '../controllers/reservationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Reservation:
 *       type: object
 *       required:
 *         - date
 *         - time
 *         - guests
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated id of the reservation
 *         user:
 *           type: string
 *           description: The user ID who created the reservation
 *         date:
 *           type: string
 *           format: date
 *           description: The date of the reservation
 *         time:
 *           type: string
 *           description: The time of reservation (e.g. 19:30)
 *         guests:
 *           type: integer
 *           minimum: 1
 *           description: Number of guests
 *         indoor:
 *           type: boolean
 *           default: true
 *           description: Seating preference (indoor vs outdoor)
 *         specialRequests:
 *           type: string
 *           description: Any special requests or comments
 *         status:
 *           type: string
 *           enum: [Pending, Confirmed, Cancelled]
 *           default: Pending
 *           description: Reservation status
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/reservations:
 *   post:
 *     summary: Create a new reservation
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - date
 *               - time
 *               - guests
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *               time:
 *                 type: string
 *               guests:
 *                 type: integer
 *               indoor:
 *                 type: boolean
 *               specialRequests:
 *                 type: string
 *     responses:
 *       201:
 *         description: Reservation created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Reservation'
 *       401:
 *         description: Not authorized
 *   get:
 *     summary: Retrieve all reservations (Staff / Admin only)
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all reservations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Reservation'
 *       401:
 *         description: Not authorized
 */
router.route('/')
  .post(protect, createReservation)
  .get(protect, getReservations);

/**
 * @swagger
 * /api/reservations/myreservations:
 *   get:
 *     summary: Get current authenticated user's reservations
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User reservations list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Reservation'
 *       401:
 *         description: Not authorized
 */
router.route('/myreservations')
  .get(protect, getUserReservations);

/**
 * @swagger
 * /api/reservations/{id}/status:
 *   put:
 *     summary: Update reservation status
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Reservation ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Pending, Confirmed, Cancelled]
 *     responses:
 *       200:
 *         description: Reservation status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Reservation'
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Reservation not found
 */
router.route('/:id/status')
  .put(protect, updateReservationStatus);

export default router;

