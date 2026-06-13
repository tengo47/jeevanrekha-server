import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import DialysisSession from '../models/DialysisSession.js';
import Machine from '../models/Machine.js';
import Patient from '../models/Patient.js';
import { generateId } from '../services/idGenerator.js';

const POPULATE = [
  { path: 'patient', select: 'name patientId weight' },
  { path: 'doctor', select: 'name doctorId color' },
  { path: 'machine', select: 'name machineId state' },
];

/** Sync machine state from the session status. */
async function syncMachine(machineId, status) {
  if (!machineId) return;
  if (status === 'In Progress') await Machine.findByIdAndUpdate(machineId, { state: 'busy' });
  else if (status === 'Completed' || status === 'Cancelled') await Machine.findByIdAndUpdate(machineId, { state: 'free' });
}

/** GET /api/sessions?status=&date=&patient= */
export const listSessions = asyncHandler(async (req, res) => {
  const { status, patient } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (patient) filter.patient = patient;
  const sessions = await DialysisSession.find(filter).populate(POPULATE).sort({ date: -1, start: 1 }).lean();
  return ok(res, sessions, 'Sessions');
});

/** GET /api/sessions/:id */
export const getSession = asyncHandler(async (req, res) => {
  const session = await DialysisSession.findById(req.params.id).populate(POPULATE).lean();
  if (!session) throw ApiError.notFound('Session not found');
  return ok(res, session, 'Session');
});

/** POST /api/sessions */
export const createSession = asyncHandler(async (req, res) => {
  const sessionId = await generateId('session');
  let session = await DialysisSession.create({ ...req.body, sessionId });
  await syncMachine(session.machine, session.status);
  session = await session.populate(POPULATE);
  return created(res, session, 'Session created');
});

/** PUT /api/sessions/:id */
export const updateSession = asyncHandler(async (req, res) => {
  const session = await DialysisSession.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate(POPULATE);
  if (!session) throw ApiError.notFound('Session not found');

  await syncMachine(session.machine?._id, session.status);

  // On completion, record the patient's last visit + post weight.
  if (req.body.status === 'Completed' && session.patient) {
    const update = { lastVisit: session.date };
    if (session.vitals?.postWeight) update.weight = session.vitals.postWeight;
    await Patient.findByIdAndUpdate(session.patient._id, update);
  }
  return ok(res, session, 'Session updated');
});

/** DELETE /api/sessions/:id */
export const deleteSession = asyncHandler(async (req, res) => {
  const session = await DialysisSession.findByIdAndDelete(req.params.id);
  if (!session) throw ApiError.notFound('Session not found');
  if (session.machine) await Machine.findByIdAndUpdate(session.machine, { state: 'free' });
  return ok(res, null, 'Session deleted');
});
