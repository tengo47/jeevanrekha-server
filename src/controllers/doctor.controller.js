import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import { generateId } from '../services/idGenerator.js';

/** GET /api/doctors?search= */
export const listDoctors = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const filter = {};
  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { specialization: new RegExp(search, 'i') },
      { doctorId: new RegExp(search, 'i') },
    ];
  }
  const doctors = await Doctor.find(filter).sort({ createdAt: 1 }).lean();
  return ok(res, doctors, 'Doctors');
});

/** GET /api/doctors/:id */
export const getDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id).lean();
  if (!doctor) throw ApiError.notFound('Doctor not found');
  const patientCount = await Patient.countDocuments({ assignedDoctor: doctor._id });
  return ok(res, { ...doctor, patientCount }, 'Doctor');
});

/** POST /api/doctors */
export const createDoctor = asyncHandler(async (req, res) => {
  const doctorId = await generateId('doctor');
  const doctor = await Doctor.create({ ...req.body, doctorId });
  return created(res, doctor, 'Doctor created');
});

/** PUT /api/doctors/:id */
export const updateDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!doctor) throw ApiError.notFound('Doctor not found');
  return ok(res, doctor, 'Doctor updated');
});

/** DELETE /api/doctors/:id */
export const deleteDoctor = asyncHandler(async (req, res) => {
  const assigned = await Patient.countDocuments({ assignedDoctor: req.params.id });
  if (assigned > 0) {
    throw ApiError.conflict(`Cannot delete — ${assigned} patient(s) are assigned to this doctor`);
  }
  const doctor = await Doctor.findByIdAndDelete(req.params.id);
  if (!doctor) throw ApiError.notFound('Doctor not found');
  return ok(res, null, 'Doctor deleted');
});
