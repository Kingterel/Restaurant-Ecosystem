import express from 'express';
import { getRiders, getAvailableRiders, updateRiderStatus } from '../controllers/riderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getRiders);

router.route('/available')
  .get(protect, getAvailableRiders);

router.route('/:id/status')
  .put(protect, updateRiderStatus);

export default router;
