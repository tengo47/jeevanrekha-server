import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  listInvoices,
  getInvoice,
  createInvoice,
  updateInvoice,
  recordPayment,
  deleteInvoice,
} from '../controllers/invoice.controller.js';

const router = Router();

router.use(protect);

router.get('/', authorize('admin', 'staff'), listInvoices);
router.get('/:id', authorize('admin', 'staff'), getInvoice);

router.post(
  '/',
  authorize('admin', 'staff'),
  [body('patient').notEmpty().withMessage('Patient is required')],
  validate,
  createInvoice
);

router.put('/:id', authorize('admin', 'staff'), updateInvoice);
router.put('/:id/payment', authorize('admin', 'staff'), recordPayment);
router.delete('/:id', authorize('admin'), deleteInvoice);

export default router;
