import mongoose from 'mongoose';

export const MACHINE_STATES = ['free', 'busy', 'maint'];

const machineSchema = new mongoose.Schema(
  {
    machineId: { type: String, unique: true, index: true },
    name: { type: String, required: true, trim: true }, // e.g. "Fresenius 4008S"
    state: { type: String, enum: MACHINE_STATES, default: 'free' },
  },
  { timestamps: true }
);

const Machine = mongoose.model('Machine', machineSchema);
export default Machine;
