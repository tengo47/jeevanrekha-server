import mongoose from 'mongoose';

export const APPT_TYPES = ['Dialysis Session', 'Consultation', 'Follow-up'];
export const APPT_STATUS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const appointmentSchema = new mongoose.Schema(
  {
    apptId: { type: String, unique: true, index: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    date: { type: Date, required: true, index: true },
    time: { type: String, required: true, trim: true }, // e.g. "09:30 AM"
    type: { type: String, enum: APPT_TYPES, default: 'Consultation' },
    status: { type: String, enum: APPT_STATUS, default: 'Pending', index: true },
    source: { type: String, enum: ['staff', 'online'], default: 'staff' },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;
