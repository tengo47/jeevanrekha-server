import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  listDoctors,
  getDoctor,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} from '../controllers/doctor.controller.js';

const router = Router();

router.use(protect);

router.get('/', authorize('admin', 'doctor', 'staff'), listDoctors);
router.get('/:id', authorize('admin', 'doctor', 'staff'), getDoctor);

router.post(
  '/',
  authorize('admin'),
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('specialization').trim().notEmpty().withMessage('Specialization is required'),
  ],
  validate,
  createDoctor
);

router.put('/:id', authorize('admin'), updateDoctor);
router.delete('/:id', authorize('admin'), deleteDoctor);

export default router;
