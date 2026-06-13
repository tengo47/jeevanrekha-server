import mongoose from 'mongoose';

export const DOCTOR_STATUS = ['Available', 'On Rounds', 'Off Duty'];
const COLORS = ['blue', 'green', 'navy', 'amber'];

const doctorSchema = new mongoose.Schema(
  {
    doctorId: { type: String, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    qualification: { type: String, trim: true },
    experience: { type: String, trim: true }, // e.g. "18 yrs"
    phone: { type: String, trim: true },
    timings: { type: String, trim: true },
    status: { type: String, enum: DOCTOR_STATUS, default: 'Available' },
    color: { type: String, enum: COLORS, default: 'blue' },
    userRef: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Doctor = mongoose.model('Doctor', doctorSchema);
export default Doctor;
