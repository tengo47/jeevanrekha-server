import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { overview } from '../controllers/reports.controller.js';

const router = Router();

router.get('/overview', protect, authorize('admin', 'doctor', 'staff'), overview);

export default router;
