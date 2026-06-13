import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok } from '../utils/apiResponse.js';
import Notification from '../models/Notification.js';

/** Build a filter that scopes notifications to the requesting user's role. */
function audienceFilter(req) {
  return { audience: req.user.role };
}

/** GET /api/notifications?limit= — recent notifications for the user's role. */
export const listNotifications = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 50);
  const [items, unread] = await Promise.all([
    Notification.find(audienceFilter(req)).sort({ createdAt: -1 }).limit(limit).lean(),
    Notification.countDocuments({ ...audienceFilter(req), read: false }),
  ]);
  return ok(res, { items, unread }, 'Notifications');
});

/** GET /api/notifications/unread-count */
export const unreadCount = asyncHandler(async (req, res) => {
  const unread = await Notification.countDocuments({ ...audienceFilter(req), read: false });
  return ok(res, { unread }, 'Unread count');
});

/** PATCH /api/notifications/:id/read — mark one as read. */
export const markRead = asyncHandler(async (req, res) => {
  const n = await Notification.findOneAndUpdate(
    { _id: req.params.id, ...audienceFilter(req) },
    { read: true },
    { new: true }
  );
  if (!n) throw ApiError.notFound('Notification not found');
  return ok(res, n, 'Marked read');
});

/** PATCH /api/notifications/read-all — mark all visible as read. */
export const markAllRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ ...audienceFilter(req), read: false }, { read: true });
  return ok(res, null, 'All marked read');
});
