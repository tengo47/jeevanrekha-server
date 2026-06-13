import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  listMachines,
  createMachine,
  updateMachine,
  deleteMachine,
} from '../controllers/machine.controller.js';

const router = Router();

router.use(protect);

router.get('/', authorize('admin', 'doctor', 'staff'), listMachines);
router.post(
  '/',
  authorize('admin', 'staff'),
  [body('name').trim().notEmpty().withMessage('Machine name is required')],
  validate,
  createMachine
);
router.put('/:id', authorize('admin', 'staff'), updateMachine);
router.delete('/:id', authorize('admin'), deleteMachine);

export default router;
