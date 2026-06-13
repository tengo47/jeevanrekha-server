import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import DialysisSession from '../models/DialysisSession.js';
import Invoice from '../models/Invoice.js';
import User from '../models/User.js';
import { generateId } from '../services/idGenerator.js';
import { notify } from '../services/notify.js';

/** Returns the patient _id for the logged-in patient, creating a record if needed. */
async function resolvePatientId(user) {
  if (user.patientRef) return user.patientRef;
  const patientId = await generateId('patient');
  const patient = await Patient.create({
    patientId,
    name: user.name,
    phone: user.phone,
    status: 'Active',
    userRef: user._id,
  });
  await User.findByIdAndUpdate(user._id, { patientRef: patient._id });
  return patient._id;
}

/** GET /api/portal/me */
export const getProfile = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const patient = await Patient.findById(id).populate('assignedDoctor', 'name doctorId specialization').lean();
  return ok(res, patient, 'Profile');
});

/** PUT /api/portal/profile — limited self-editable fields. */
export const updateProfile = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const allowed = (({ phone, address, emergencyContact }) => ({ phone, address, emergencyContact }))(req.body);
  const patient = await Patient.findByIdAndUpdate(id, allowed, { new: true, runValidators: true });
  return ok(res, patient, 'Profile updated');
});

/** GET /api/portal/doctors — minimal list for the booking form. */
export const bookingDoctors = asyncHandler(async (req, res) => {
  const doctors = await Doctor.find({}).select('name specialization timings').sort({ name: 1 }).lean();
  return ok(res, doctors, 'Doctors');
});

/** GET /api/portal/appointments */
export const myAppointments = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const appts = await Appointment.find({ patient: id }).populate('doctor', 'name specialization').sort({ date: -1 }).lean();
  return ok(res, appts, 'My appointments');
});

/** POST /api/portal/appointments — online booking (request). */
export const requestAppointment = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const { doctor, date, time, type } = req.body;
  if (!doctor || !date || !time) throw ApiError.badRequest('Doctor, date and time are required');
  const apptId = await generateId('appointment');
  let appt = await Appointment.create({
    apptId,
    patient: id,
    doctor,
    date,
    time,
    type: type || 'Consultation',
    status: 'Pending',
    source: 'online',
  });
  appt = await appt.populate('doctor', 'name specialization');
  await notify({
    type: 'appointment',
    title: 'Online appointment request',
    message: `${req.user.name} requested ${appt.type} with ${appt.doctor?.name || 'a doctor'} · ${apptId}`,
    icon: 'appointments',
    tone: 'blue',
    link: '/admin/appointments',
    audience: ['admin', 'staff', 'doctor'],
  });
  return created(res, appt, 'Appointment requested — pending confirmation');
});

/** GET /api/portal/sessions (reports) */
export const mySessions = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const sessions = await DialysisSession.find({ patient: id })
    .populate('doctor', 'name')
    .populate('machine', 'name machineId')
    .sort({ date: -1 })
    .lean();
  return ok(res, sessions, 'My sessions');
});

/** GET /api/portal/invoices */
export const myInvoices = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const invoices = await Invoice.find({ patient: id }).sort({ date: -1 });
  return ok(res, invoices, 'My invoices');
});

/** GET /api/portal/summary */
export const summary = asyncHandler(async (req, res) => {
  const id = await resolvePatientId(req.user);
  const now = new Date();

  const [nextAppt, lastSession, invoices, apptCount] = await Promise.all([
    Appointment.findOne({ patient: id, date: { $gte: now }, status: { $in: ['Pending', 'Confirmed'] } })
      .populate('doctor', 'name')
      .sort({ date: 1 })
      .lean(),
    DialysisSession.findOne({ patient: id, status: 'Completed' }).sort({ date: -1 }).lean(),
    Invoice.find({ patient: id }),
    Appointment.countDocuments({ patient: id }),
  ]);

  const outstanding = invoices.reduce((sum, inv) => sum + Math.max(0, (inv.amount || 0) - (inv.paid || 0)), 0);

  return ok(res, {
    nextAppt,
    lastSession,
    outstanding,
    counts: { appointments: apptCount, invoices: invoices.length },
  }, 'Portal summary');
});
