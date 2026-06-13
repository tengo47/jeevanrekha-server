import mongoose from 'mongoose';

export const BOOKING_TYPES = [
  'Dialysis Session',
  'Kidney Care Consultation',
  'Follow Up Visit',
  'Emergency Dialysis',
];
export const BOOKING_STATUS = ['New', 'Contacted', 'Confirmed', 'Closed'];

const bookingRequestSchema = new mongoose.Schema(
  {
    ref: { type: String, unique: true, index: true }, // JRD-REQ-####
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    age: { type: Number, min: 1, max: 120 },
    type: { type: String, enum: BOOKING_TYPES, default: 'Kidney Care Consultation' },
    preferredDate: { type: Date },
    preferredSlot: { type: String, trim: true }, // e.g. "Morning (6 AM – 10 AM)"
    status: { type: String, enum: BOOKING_STATUS, default: 'New', index: true },
    notes: { type: String, trim: true },
    source: { type: String, default: 'website' },
  },
  { timestamps: true }
);

const BookingRequest = mongoose.model('BookingRequest', bookingRequestSchema);
export default BookingRequest;
