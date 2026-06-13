/**
 * Seed script — creates role logins + demo doctors, patients and appointments
 * mirroring the approved demo. Domain collections are reset on each run; user
 * accounts are preserved (only missing ones are added).
 *
 * Run: npm run seed
 */
import mongoose from 'mongoose';
import env from '../config/env.js';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';
import Machine from '../models/Machine.js';
import DialysisSession from '../models/DialysisSession.js';
import Invoice from '../models/Invoice.js';
import BookingRequest from '../models/BookingRequest.js';
import Notification from '../models/Notification.js';
import Setting from '../models/Setting.js';
import { ensureCounterAtLeast } from '../services/idGenerator.js';
import {
  doctors as demoDoctors,
  patients as demoPatients,
  appointments as demoAppointments,
  machines as demoMachines,
  sessions as demoSessions,
  invoices as demoInvoices,
} from './demoData.js';

const users = [
  { name: 'Admin', email: env.seed.adminEmail, password: env.seed.adminPassword, role: 'admin', avatarColor: 'navy', phone: '+91 90000 00001' },
  { name: 'Dr. Anil Mehrotra', email: 'doctor@jeevanrekha.com', password: 'Doctor@123', role: 'doctor', avatarColor: 'blue', phone: '+91 90000 00002' },
  { name: 'Riya Sharma', email: 'staff@jeevanrekha.com', password: 'Staff@123', role: 'staff', avatarColor: 'green', phone: '+91 90000 00003' },
  { name: 'Ramesh Kumar Gupta', email: 'patient@jeevanrekha.com', password: 'Patient@123', role: 'patient', avatarColor: 'amber', phone: '+91 98765 12340' },
];

async function seedUsers() {
  for (const u of users) {
    const existing = await User.findOne({ email: u.email });
    if (existing) continue;
    await new User({ ...u, password: u.password }).save();
    console.log(`✓ user: ${u.role} ${u.email}`);
  }
}

async function run() {
  await connectDB();

  // --- Users ---
  await seedUsers();

  // --- Reset domain collections ---
  await Promise.all([
    Doctor.deleteMany({}),
    Patient.deleteMany({}),
    Appointment.deleteMany({}),
    Machine.deleteMany({}),
    DialysisSession.deleteMany({}),
    Invoice.deleteMany({}),
    BookingRequest.deleteMany({}),
    Notification.deleteMany({}),
  ]);

  // --- Doctors ---
  const doctorDocs = await Doctor.insertMany(demoDoctors);
  const doctorByName = Object.fromEntries(doctorDocs.map((d) => [d.name, d._id]));
  console.log(`✓ ${doctorDocs.length} doctors`);

  // --- Patients (resolve assigned doctor + parse dates) ---
  const patientPayload = demoPatients.map((p) => ({
    patientId: p.patientId,
    name: p.name,
    age: p.age,
    gender: p.gender,
    blood: p.blood,
    phone: p.phone,
    address: p.address,
    condition: p.condition,
    assignedDoctor: doctorByName[p.doctorName],
    schedule: p.schedule,
    weight: p.weight,
    accessType: p.accessType,
    emergencyContact: p.emergencyContact,
    registeredAt: new Date(p.registeredAt),
    lastVisit: new Date(p.lastVisit),
    status: p.status,
  }));
  const patientDocs = await Patient.insertMany(patientPayload);
  const patientByPid = Object.fromEntries(patientDocs.map((p) => [p.patientId, p._id]));
  console.log(`✓ ${patientDocs.length} patients`);

  // Link the demo patient login to its patient record (for the portal later).
  const ramesh = patientDocs.find((p) => p.patientId === 'JRD-1001');
  if (ramesh) {
    const patientUser = await User.findOne({ email: 'patient@jeevanrekha.com' });
    if (patientUser) {
      patientUser.patientRef = ramesh._id;
      await patientUser.save();
      ramesh.userRef = patientUser._id;
      await ramesh.save();
    }
  }

  // --- Appointments (day-of-month in June 2026) ---
  const apptPayload = demoAppointments.map((a) => ({
    apptId: a.apptId,
    patient: patientByPid[a.pid],
    doctor: doctorByName[a.doctorName],
    date: new Date(2026, 5, a.day), // month 5 = June
    time: a.time,
    type: a.type,
    status: a.status,
    source: 'staff',
  }));
  const apptDocs = await Appointment.insertMany(apptPayload);
  console.log(`✓ ${apptDocs.length} appointments`);

  // --- Machines ---
  const machineDocs = await Machine.insertMany(demoMachines);
  const machineByMid = Object.fromEntries(machineDocs.map((m) => [m.machineId, m._id]));
  console.log(`✓ ${machineDocs.length} machines`);

  // --- Dialysis sessions (dated to today so the live floor is populated) ---
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const sessionPayload = demoSessions.map((s) => ({
    sessionId: s.sessionId,
    patient: patientByPid[s.pid],
    machine: machineByMid[s.machineId],
    doctor: doctorByName[s.doctorName],
    technician: s.technician,
    date: today,
    start: s.start,
    duration: s.duration,
    progress: s.progress,
    status: s.status,
    vitals: s.vitals,
  }));
  const sessionDocs = await DialysisSession.insertMany(sessionPayload);
  console.log(`✓ ${sessionDocs.length} dialysis sessions`);

  // --- Invoices ---
  const invoicePayload = demoInvoices.map((inv) => {
    const paid = inv.paid;
    const status = paid >= inv.amount && inv.amount > 0 ? 'Paid' : paid > 0 ? 'Partial' : 'Pending';
    return {
      invoiceId: inv.invoiceId,
      patient: patientByPid[inv.pid],
      date: new Date(inv.date),
      items: [{ description: inv.description, qty: 1, unitPrice: inv.amount, amount: inv.amount }],
      amount: inv.amount,
      paid,
      mode: inv.mode,
      status,
    };
  });
  const invoiceDocs = await Invoice.insertMany(invoicePayload);
  console.log(`✓ ${invoiceDocs.length} invoices`);

  // --- Booking requests (online leads from the public website) ---
  const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
  const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(0, 0, 0, 0); return d; };
  const bookingDocs = await BookingRequest.insertMany([
    { ref: 'JRD-REQ-0001', name: 'Sunita Verma', phone: '+91 98180 22113', age: 62, type: 'Dialysis Session', preferredDate: inDays(1), preferredSlot: 'Morning (6 AM – 10 AM)', status: 'New', createdAt: daysAgo(0) },
    { ref: 'JRD-REQ-0002', name: 'Mahesh Yadav', phone: '+91 99100 55421', age: 54, type: 'Kidney Care Consultation', preferredDate: inDays(2), preferredSlot: 'Afternoon (1 PM – 5 PM)', status: 'Contacted', createdAt: daysAgo(1) },
    { ref: 'JRD-REQ-0003', name: 'Farida Khan', phone: '+91 90150 78890', age: 47, type: 'Follow Up Visit', preferredDate: inDays(3), preferredSlot: 'Evening (5 PM – 10 PM)', status: 'Confirmed', createdAt: daysAgo(2) },
    { ref: 'JRD-REQ-0004', name: 'Rajiv Malhotra', phone: '+91 98711 30021', age: 70, type: 'Emergency Dialysis', preferredDate: inDays(0), preferredSlot: 'Late Morning (10 AM – 1 PM)', status: 'New', createdAt: daysAgo(0) },
  ]);
  console.log(`✓ ${bookingDocs.length} booking requests`);

  // --- Notifications (activity feed for staff/admin) ---
  const notifDocs = await Notification.insertMany([
    { type: 'booking', title: 'New appointment request', message: 'Rajiv Malhotra (+91 98711 30021) requested Emergency Dialysis · JRD-REQ-0004', icon: 'appointments', tone: 'red', link: '/admin/appointments', audience: ['admin', 'staff'], read: false, createdAt: daysAgo(0) },
    { type: 'booking', title: 'New appointment request', message: 'Sunita Verma (+91 98180 22113) requested Dialysis Session · JRD-REQ-0001', icon: 'appointments', tone: 'green', link: '/admin/appointments', audience: ['admin', 'staff'], read: false, createdAt: daysAgo(0) },
    { type: 'session', title: 'Dialysis session in progress', message: 'Machine M-02 running a session for JRD-1003', icon: 'sessions', tone: 'blue', link: '/admin/sessions', audience: ['admin', 'doctor', 'staff'], read: false, createdAt: daysAgo(0) },
    { type: 'invoice', title: 'Payment recorded', message: 'INV-2026-0003 partially paid — balance outstanding', icon: 'billing', tone: 'amber', link: '/admin/billing', audience: ['admin', 'staff'], read: true, createdAt: daysAgo(1) },
    { type: 'patient', title: 'New patient registered', message: 'A new patient self-registered via the portal', icon: 'patients', tone: 'green', link: '/admin/patients', audience: ['admin', 'staff'], read: true, createdAt: daysAgo(2) },
  ]);
  console.log(`✓ ${notifDocs.length} notifications`);

  // --- Clinic settings (singleton) ---
  await Setting.findOneAndUpdate({ key: 'clinic' }, { key: 'clinic' }, { upsert: true, setDefaultsOnInsert: true });
  console.log('✓ clinic settings');

  // --- Continue ID counters after the demo IDs ---
  await ensureCounterAtLeast('booking', 4);
  await ensureCounterAtLeast('patient', 1012);
  await ensureCounterAtLeast('doctor', 5);
  await ensureCounterAtLeast('machine', 6);
  await ensureCounterAtLeast('appointment', 2060);
  await ensureCounterAtLeast('session', 3108);
  await ensureCounterAtLeast('invoice', 541);

  await mongoose.disconnect();
  console.log('🌱 Seed complete.');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
