import mongoose from 'mongoose';

export const NOTIF_TYPES = ['booking', 'appointment', 'session', 'invoice', 'patient', 'system'];
// Audience: which roles should see this notification.
export const NOTIF_AUDIENCE = ['admin', 'doctor', 'staff'];

const notificationSchema = new mongoose.Schema(
  {
    type: { type: String, enum: NOTIF_TYPES, default: 'system', index: true },
    title: { type: String, required: true, trim: true },
    message: { type: String, trim: true },
    icon: { type: String, trim: true }, // maps to a front-end icon name
    tone: { type: String, default: 'blue' }, // blue | green | amber | red
    link: { type: String, trim: true }, // optional in-app route
    audience: { type: [String], default: ['admin', 'staff'] },
    read: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
