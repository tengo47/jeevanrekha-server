import mongoose from 'mongoose';

export const SESSION_STATUS = ['Scheduled', 'In Progress', 'Completed', 'Cancelled'];

const vitalsSchema = new mongoose.Schema(
  {
    preBP: { type: String, default: '' },
    postBP: { type: String, default: '' },
    preWeight: { type: String, default: '' },
    postWeight: { type: String, default: '' },
    pulse: { type: String, default: '' },
    ufGoal: { type: String, default: '' },
    bloodFlow: { type: String, default: '' },
  },
  { _id: false }
);

const sessionSchema = new mongoose.Schema(
  {
    sessionId: { type: String, unique: true, index: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine' },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    technician: { type: String, trim: true },
    date: { type: Date, default: Date.now, index: true },
    start: { type: String, trim: true }, // e.g. "09:30 AM"
    duration: { type: String, trim: true, default: '4 hrs' },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    status: { type: String, enum: SESSION_STATUS, default: 'Scheduled', index: true },
    vitals: { type: vitalsSchema, default: () => ({}) },
  },
  { timestamps: true }
);

const DialysisSession = mongoose.model('DialysisSession', sessionSchema);
export default DialysisSession;
