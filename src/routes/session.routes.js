import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  listSessions,
  getSession,
  createSession,
  updateSession,
  deleteSession,
} from '../controllers/session.controller.js';

const router = Router();

router.use(protect);

router.get('/', authorize('admin', 'doctor', 'staff'), listSessions);
router.get('/:id', authorize('admin', 'doctor', 'staff'), getSession);

router.post(
  '/',
  authorize('admin', 'doctor', 'staff'),
  [body('patient').notEmpty().withMessage('Patient is required')],
  validate,
  createSession
);

router.put('/:id', authorize('admin', 'doctor', 'staff'), updateSession);
router.delete('/:id', authorize('admin', 'staff'), deleteSession);

export default router;
