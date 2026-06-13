import mongoose from 'mongoose';

// Single-document collection holding clinic-wide configuration.
const settingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'clinic', unique: true, index: true },
    clinicName: { type: String, default: 'Jeevan Rekha Dialysis Center' },
    tagline: { type: String, default: 'Aapki Jeevan Rekha – Hamari Zimmedari' },
    email: { type: String, default: 'care@jeevanrekhadialysis.in' },
    phone: { type: String, default: '+91 124 400 1234' },
    emergencyPhone: { type: String, default: '+91 98765 00911' },
    address: {
      type: String,
      default: 'Jai Sai Ram Hospital, New Palam Vihar Phase 2, Sector 110, Gurugram, Haryana',
    },
    timings: { type: String, default: 'Daily: 6:00 AM – 10:00 PM' },
    // Operational defaults
    sessionRate: { type: Number, default: 2200 },
    consultationRate: { type: Number, default: 600 },
    gstPercent: { type: Number, default: 0 },
    currency: { type: String, default: '₹' },
    // Toggles
    allowOnlineBooking: { type: Boolean, default: true },
    allowSelfRegister: { type: Boolean, default: true },
    notifyOnBooking: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Setting = mongoose.model('Setting', settingSchema);
export default Setting;
