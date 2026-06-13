import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  listAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from '../controllers/appointment.controller.js';

const router = Router();

router.use(protect);

router.get('/', authorize('admin', 'doctor', 'staff'), listAppointments);
router.get('/:id', authorize('admin', 'doctor', 'staff'), getAppointment);

router.post(
  '/',
  authorize('admin', 'staff'),
  [
    body('patient').notEmpty().withMessage('Patient is required'),
    body('doctor').notEmpty().withMessage('Doctor is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('time').trim().notEmpty().withMessage('Time is required'),
  ],
  validate,
  createAppointment
);

router.put('/:id', authorize('admin', 'doctor', 'staff'), updateAppointment);
router.delete('/:id', authorize('admin', 'staff'), deleteAppointment);

export default router;
