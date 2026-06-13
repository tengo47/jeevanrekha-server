import mongoose from 'mongoose';

/** Atomic sequence counters for human-readable IDs (JRD-/DOC-/APT-/DS-/INV-). */
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // sequence key e.g. 'patient'
  seq: { type: Number, default: 0 },
});

const Counter = mongoose.model('Counter', counterSchema);
export default Counter;
