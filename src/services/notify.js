import Notification from '../models/Notification.js';

/**
 * Create a notification. Failures are swallowed (never break the parent action).
 * @param {object} n - { type, title, message, icon, tone, link, audience }
 */
export async function notify(n) {
  try {
    return await Notification.create(n);
  } catch (err) {
    // Notifications are best-effort; log and continue.
    console.error('notify() failed:', err.message);
    return null;
  }
}
