import asyncHandler from '../utils/asyncHandler.js';
import { ok } from '../utils/apiResponse.js';
import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import DialysisSession from '../models/DialysisSession.js';
import Machine from '../models/Machine.js';
import Invoice from '../models/Invoice.js';

function dayBounds(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
}

/** GET /api/dashboard/stats */
export const getStats = asyncHandler(async (req, res) => {
  const now = new Date();
  const { start: todayStart, end: todayEnd } = dayBounds(now);

  const [
    totalPatients,
    activePatients,
    totalDoctors,
    availableDoctors,
    todaysAppointments,
    pendingAppointments,
    statusAgg,
    typeAgg,
    recentPatients,
    upcoming,
    sessionsInProgress,
    machinesFree,
  ] = await Promise.all([
    Patient.countDocuments({}),
    Patient.countDocuments({ status: 'Active' }),
    Doctor.countDocuments({}),
    Doctor.countDocuments({ status: 'Available' }),
    Appointment.countDocuments({ date: { $gte: todayStart, $lt: todayEnd } }),
    Appointment.countDocuments({ status: 'Pending' }),
    Appointment.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Appointment.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]),
    Patient.find({}).sort({ createdAt: -1 }).limit(5)
      .populate('assignedDoctor', 'name color')
      .select('patientId name condition status createdAt assignedDoctor')
      .lean(),
    Appointment.find({ date: { $gte: todayStart } })
      .sort({ date: 1, time: 1 })
      .limit(6)
      .populate([{ path: 'patient', select: 'name patientId' }, { path: 'doctor', select: 'name' }])
      .lean(),
    DialysisSession.countDocuments({ status: 'In Progress' }),
    Machine.countDocuments({ state: 'free' }),
  ]);

  // Billing aggregates.
  const revenueAgg = await Invoice.aggregate([
    { $group: { _id: null, collected: { $sum: '$paid' }, billed: { $sum: '$amount' } } },
  ]);
  const collected = revenueAgg[0]?.collected || 0;
  const outstanding = Math.max(0, (revenueAgg[0]?.billed || 0) - collected);

  // Monthly collected revenue (last 6 months) for the chart.
  const sixMonthsAgo = new Date(todayStart.getFullYear(), todayStart.getMonth() - 5, 1);
  const monthlyAgg = await Invoice.aggregate([
    { $match: { date: { $gte: sixMonthsAgo } } },
    { $group: { _id: { y: { $year: '$date' }, m: { $month: '$date' } }, total: { $sum: '$paid' } } },
  ]);
  const monthlyMap = Object.fromEntries(monthlyAgg.map((d) => [`${d._id.y}-${d._id.m}`, d.total]));
  const monthly = { labels: [], values: [] };
  for (let i = 5; i >= 0; i--) {
    const d = new Date(todayStart.getFullYear(), todayStart.getMonth() - i, 1);
    monthly.labels.push(d.toLocaleDateString('en-US', { month: 'short' }));
    monthly.values.push(monthlyMap[`${d.getFullYear()}-${d.getMonth() + 1}`] || 0);
  }

  // Weekly appointment counts (last 7 days incl. today) for the chart.
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 6);
  const weekAgg = await Appointment.aggregate([
    { $match: { date: { $gte: weekStart, $lt: todayEnd } } },
    { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } }, count: { $sum: 1 } } },
  ]);
  const weekMap = Object.fromEntries(weekAgg.map((d) => [d._id, d.count]));
  const weekly = { labels: [], values: [] };
  for (let i = 6; i >= 0; i--) {
    const d = new Date(todayStart);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    weekly.labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
    weekly.values.push(weekMap[key] || 0);
  }

  const byStatus = Object.fromEntries(statusAgg.map((s) => [s._id, s.count]));
  const byType = Object.fromEntries(typeAgg.map((t) => [t._id, t.count]));

  return ok(res, {
    cards: {
      totalPatients,
      activePatients,
      totalDoctors,
      availableDoctors,
      todaysAppointments,
      pendingAppointments,
      sessionsInProgress,
      machinesFree,
      revenue: collected,
      outstanding,
    },
    byStatus,
    byType,
    weekly,
    monthly,
    recentPatients,
    upcoming,
  }, 'Dashboard stats');
});
