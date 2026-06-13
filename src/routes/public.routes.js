import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  publicInfo,
  createBooking,
  listBookings,
  updateBooking,
  publicDoctors,
} from '../controllers/public.controller.js';

const router = Router();

// ---- Public (no auth) ----
router.get('/info', publicInfo);
router.get('/doctors-feed', publicDoctors);
router.post(
  '/bookings',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('phone').trim().notEmpty().withMessage('Mobile number is required'),
    body('age').optional({ nullable: true }).isInt({ min: 1, max: 120 }).withMessage('Enter a valid age'),
  ],
  validate,
  createBooking
);

// ---- Staff/admin (protected) ----
router.get('/bookings', protect, authorize('admin', 'staff', 'doctor'), listBookings);
router.patch('/bookings/:id', protect, authorize('admin', 'staff'), updateBooking);

export default router;
