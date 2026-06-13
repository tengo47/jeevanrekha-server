import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';
import { generateId } from '../services/idGenerator.js';

/** GET /api/patients?search=&status= */
export const listPatients = asyncHandler(async (req, res) => {
  const { search, status } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { patientId: new RegExp(search, 'i') },
      { phone: new RegExp(search, 'i') },
      { condition: new RegExp(search, 'i') },
    ];
  }
  const patients = await Patient.find(filter)
    .populate('assignedDoctor', 'name doctorId specialization color')
    .sort({ createdAt: -1 })
    .lean();
  return ok(res, patients, 'Patients');
});

/** GET /api/patients/:id */
export const getPatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id)
    .populate('assignedDoctor', 'name doctorId specialization color')
    .lean();
  if (!patient) throw ApiError.notFound('Patient not found');
  const appointments = await Appointment.find({ patient: patient._id })
    .populate('doctor', 'name doctorId')
    .sort({ date: -1 })
    .limit(10)
    .lean();
  return ok(res, { ...patient, appointments }, 'Patient');
});

/** POST /api/patients */
export const createPatient = asyncHandler(async (req, res) => {
  const patientId = await generateId('patient');
  const patient = await Patient.create({ ...req.body, patientId });
  return created(res, patient, 'Patient registered');
});

/** PUT /api/patients/:id */
export const updatePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!patient) throw ApiError.notFound('Patient not found');
  return ok(res, patient, 'Patient updated');
});

/** DELETE /api/patients/:id */
export const deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndDelete(req.params.id);
  if (!patient) throw ApiError.notFound('Patient not found');
  await Appointment.deleteMany({ patient: patient._id });
  return ok(res, null, 'Patient deleted');
});
