import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { getSettings, updateSettings } from '../controllers/settings.controller.js';

const router = Router();

router.get('/', protect, authorize('admin', 'doctor', 'staff'), getSettings);
router.put('/', protect, authorize('admin'), updateSettings);

export default router;
