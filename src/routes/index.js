import { Router } from 'express';
import authRoutes from './auth.routes.js';
import doctorRoutes from './doctor.routes.js';
import patientRoutes from './patient.routes.js';
import appointmentRoutes from './appointment.routes.js';
import machineRoutes from './machine.routes.js';
import sessionRoutes from './session.routes.js';
import invoiceRoutes from './invoice.routes.js';
import portalRoutes from './portal.routes.js';
import dashboardRoutes from './dashboard.routes.js';
import publicRoutes from './public.routes.js';
import notificationRoutes from './notification.routes.js';
import reportsRoutes from './reports.routes.js';
import settingsRoutes from './settings.routes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'Jeevan Rekha API is healthy', data: { ts: new Date().toISOString() } });
});

router.use('/auth', authRoutes);
router.use('/doctors', doctorRoutes);
router.use('/patients', patientRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/machines', machineRoutes);
router.use('/sessions', sessionRoutes);
router.use('/invoices', invoiceRoutes);
router.use('/portal', portalRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/public', publicRoutes);
router.use('/notifications', notificationRoutes);
router.use('/reports', reportsRoutes);
router.use('/settings', settingsRoutes);

export default router;
