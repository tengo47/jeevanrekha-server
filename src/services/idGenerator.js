import Counter from '../models/Counter.js';

/** Atomically increment a sequence and return the new value. */
export async function nextSeq(key) {
  const c = await Counter.findByIdAndUpdate(
    key,
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return c.seq;
}

/** Ensure a counter is at least `value` (used by the seed to continue after demo IDs). */
export async function ensureCounterAtLeast(key, value) {
  const c = await Counter.findById(key);
  if (!c || c.seq < value) {
    await Counter.findByIdAndUpdate(key, { $set: { seq: value } }, { upsert: true });
  }
}

/** Build a prefixed, zero-padded id, e.g. ('JRD-', 1001, 4) → "JRD-1001". */
export function formatId(prefix, seq, pad) {
  return `${prefix}${String(seq).padStart(pad, '0')}`;
}

/** Config per entity. */
export const ID_CONFIG = {
  patient: { key: 'patient', prefix: 'JRD-', pad: 4 },
  doctor: { key: 'doctor', prefix: 'DOC-', pad: 2 },
  machine: { key: 'machine', prefix: 'M-', pad: 2 },
  appointment: { key: 'appointment', prefix: 'APT-', pad: 4 },
  session: { key: 'session', prefix: 'DS-', pad: 4 },
  invoice: { key: 'invoice', prefix: 'INV-', pad: 4 },
  booking: { key: 'booking', prefix: 'JRD-REQ-', pad: 4 },
};

/** Generate the next id for an entity defined in ID_CONFIG. */
export async function generateId(entity) {
  const cfg = ID_CONFIG[entity];
  if (!cfg) throw new Error(`Unknown id entity: ${entity}`);
  const seq = await nextSeq(cfg.key);
  return formatId(cfg.prefix, seq, cfg.pad);
}
