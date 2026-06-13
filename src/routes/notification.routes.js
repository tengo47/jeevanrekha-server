import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  listNotifications,
  unreadCount,
  markRead,
  markAllRead,
} from '../controllers/notification.controller.js';

const router = Router();

router.use(protect, authorize('admin', 'doctor', 'staff'));

router.get('/', listNotifications);
router.get('/unread-count', unreadCount);
router.patch('/read-all', markAllRead);
router.patch('/:id/read', markRead);

export default router;
