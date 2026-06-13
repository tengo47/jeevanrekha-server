import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import Appointment from '../models/Appointment.js';
import Patient from '../models/Patient.js';
import { generateId } from '../services/idGenerator.js';

const POPULATE = [
  { path: 'patient', select: 'name patientId phone' },
  { path: 'doctor', select: 'name doctorId specialization color' },
];

/** GET /api/appointments?search=&status=&type=&from=&to=&patient=&doctor= */
export const listAppointments = asyncHandler(async (req, res) => {
  const { status, type, from, to, patient, doctor } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (type) filter.type = type;
  if (patient) filter.patient = patient;
  if (doctor) filter.doctor = doctor;
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }
  const appointments = await Appointment.find(filter)
    .populate(POPULATE)
    .sort({ date: 1, time: 1 })
    .lean();
  return ok(res, appointments, 'Appointments');
});

/** GET /api/appointments/:id */
export const getAppointment = asyncHandler(async (req, res) => {
  const appt = await Appointment.findById(req.params.id).populate(POPULATE).lean();
  if (!appt) throw ApiError.notFound('Appointment not found');
  return ok(res, appt, 'Appointment');
});

/** POST /api/appointments */
export const createAppointment = asyncHandler(async (req, res) => {
  const apptId = await generateId('appointment');
  let appt = await Appointment.create({ ...req.body, apptId });
  appt = await appt.populate(POPULATE);
  return created(res, appt, 'Appointment booked');
});

/** PUT /api/appointments/:id */
export const updateAppointment = asyncHandler(async (req, res) => {
  const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate(POPULATE);
  if (!appt) throw ApiError.notFound('Appointment not found');
  // When completed, bump the patient's last visit.
  if (req.body.status === 'Completed') {
    await Patient.findByIdAndUpdate(appt.patient._id, { lastVisit: appt.date });
  }
  return ok(res, appt, 'Appointment updated');
});

/** DELETE /api/appointments/:id */
export const deleteAppointment = asyncHandler(async (req, res) => {
  const appt = await Appointment.findByIdAndDelete(req.params.id);
  if (!appt) throw ApiError.notFound('Appointment not found');
  return ok(res, null, 'Appointment deleted');
});
