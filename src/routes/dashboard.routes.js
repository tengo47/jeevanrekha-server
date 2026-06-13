import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { getStats } from '../controllers/dashboard.controller.js';

const router = Router();

router.get('/stats', protect, authorize('admin', 'doctor', 'staff'), getStats);

export default router;
