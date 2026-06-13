import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import BookingRequest, { BOOKING_STATUS } from '../models/BookingRequest.js';
import Doctor from '../models/Doctor.js';
import { generateId } from '../services/idGenerator.js';
import { notify } from '../services/notify.js';
import { getSettingsDoc } from './settings.controller.js';

/* ----------------------------- PUBLIC ----------------------------- */

/** GET /api/public/info — clinic contact details for the public site footer/contact. */
export const publicInfo = asyncHandler(async (req, res) => {
  const s = await getSettingsDoc();
  return ok(
    res,
    {
      clinicName: s.clinicName,
      tagline: s.tagline,
      email: s.email,
      phone: s.phone,
      emergencyPhone: s.emergencyPhone,
      address: s.address,
      timings: s.timings,
      allowOnlineBooking: s.allowOnlineBooking,
    },
    'Clinic info'
  );
});

/** POST /api/public/bookings — submit an online appointment request (no auth). */
export const createBooking = asyncHandler(async (req, res) => {
  const s = await getSettingsDoc();
  if (!s.allowOnlineBooking) throw ApiError.badRequest('Online booking is currently disabled');

  const { name, phone, age, type, preferredDate, preferredSlot } = req.body;
  const ref = await generateId('booking');
  const booking = await BookingRequest.create({
    ref,
    name,
    phone,
    age,
    type,
    preferredDate: preferredDate ? new Date(preferredDate) : undefined,
    preferredSlot,
  });

  if (s.notifyOnBooking) {
    await notify({
      type: 'booking',
      title: 'New appointment request',
      message: `${name} (${phone}) requested ${type || 'an appointment'} · ${ref}`,
      icon: 'appointments',
      tone: 'green',
      link: '/admin/appointments',
      audience: ['admin', 'staff'],
    });
  }

  return created(res, { ref: booking.ref }, 'Appointment request received');
});

/* --------------------------- ADMIN/STAFF -------------------------- */

/** GET /api/public/bookings?status= — list booking requests (protected). */
export const listBookings = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = {};
  if (status) filter.status = status;
  const bookings = await BookingRequest.find(filter).sort({ createdAt: -1 }).lean();
  return ok(res, bookings, 'Booking requests');
});

/** PATCH /api/public/bookings/:id — update a booking request's status/notes. */
export const updateBooking = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  if (status && !BOOKING_STATUS.includes(status)) throw ApiError.badRequest('Invalid status');
  const booking = await BookingRequest.findByIdAndUpdate(
    req.params.id,
    { ...(status ? { status } : {}), ...(notes !== undefined ? { notes } : {}) },
    { new: true, runValidators: true }
  );
  if (!booking) throw ApiError.notFound('Booking request not found');
  return ok(res, booking, 'Booking request updated');
});

/** GET /api/public/doctors-feed — quick doctor list (public, marketing). */
export const publicDoctors = asyncHandler(async (req, res) => {
  const doctors = await Doctor.find({})
    .select('name specialization qualification experience color')
    .sort({ createdAt: 1 })
    .lean();
  return ok(res, doctors, 'Doctors');
});
