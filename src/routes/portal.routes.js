import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  getProfile,
  updateProfile,
  myAppointments,
  requestAppointment,
  mySessions,
  myInvoices,
  summary,
  bookingDoctors,
} from '../controllers/portal.controller.js';

const router = Router();

// Patient-only self-service area.
router.use(protect, authorize('patient'));

router.get('/me', getProfile);
router.put('/profile', updateProfile);
router.get('/summary', summary);
router.get('/doctors', bookingDoctors);
router.get('/appointments', myAppointments);
router.post('/appointments', requestAppointment);
router.get('/sessions', mySessions);
router.get('/invoices', myInvoices);

export default router;
