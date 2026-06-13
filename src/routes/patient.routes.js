import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  listPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient,
} from '../controllers/patient.controller.js';

const router = Router();

router.use(protect);

router.get('/', authorize('admin', 'doctor', 'staff'), listPatients);
router.get('/:id', authorize('admin', 'doctor', 'staff'), getPatient);

router.post(
  '/',
  authorize('admin', 'staff'),
  [body('name').trim().notEmpty().withMessage('Patient name is required')],
  validate,
  createPatient
);

router.put('/:id', authorize('admin', 'staff'), updatePatient);
router.delete('/:id', authorize('admin'), deletePatient);

export default router;
