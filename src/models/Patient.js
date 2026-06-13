import mongoose from 'mongoose';

export const GENDERS = ['Male', 'Female', 'Other'];
export const PATIENT_STATUS = ['Active', 'Inactive'];
export const ACCESS_TYPES = ['AV Fistula (Left arm)', 'AV Fistula (Right arm)', 'AV Graft', 'Perm Cath', 'Other'];

const patientSchema = new mongoose.Schema(
  {
    patientId: { type: String, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, min: 0, max: 130 },
    gender: { type: String, enum: GENDERS },
    blood: { type: String, trim: true },
    phone: { type: String, trim: true },
    address: { type: String, trim: true },
    condition: { type: String, trim: true }, // e.g. "CKD Stage 5"
    assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    schedule: { type: String, trim: true }, // e.g. "Mon · Wed · Fri"
    weight: { type: String, trim: true },
    accessType: { type: String, trim: true },
    emergencyContact: { type: String, trim: true },
    registeredAt: { type: Date, default: Date.now },
    lastVisit: { type: Date },
    status: { type: String, enum: PATIENT_STATUS, default: 'Active' },
    userRef: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

patientSchema.index({ name: 'text', patientId: 'text', phone: 'text' });

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
