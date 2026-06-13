import asyncHandler from '../utils/asyncHandler.js';
import { ok } from '../utils/apiResponse.js';
import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import DialysisSession from '../models/DialysisSession.js';
import Machine from '../models/Machine.js';
import Invoice from '../models/Invoice.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** GET /api/reports/overview — aggregated analytics for the reports module. */
export const overview = asyncHandler(async (req, res) => {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [
    totalPatients,
    newPatientsThisMonth,
    totalDoctors,
    totalSessions,
    totalAppointments,
    invoiceAgg,
    sessionStatusAgg,
    apptTypeAgg,
    apptStatusAgg,
    genderAgg,
    conditionAgg,
    invoiceStatusAgg,
    machineStateAgg,
    revenueMonthlyAgg,
    sessionsMonthlyAgg,
    topDoctorAgg,
  ] = await Promise.all([
    Patient.countDocuments({}),
    Patient.countDocuments({ registeredAt: { $gte: monthStart } }),
    Doctor.countDocuments({}),
    DialysisSession.countDocuments({}),
    Appointment.countDocuments({}),
    Invoice.aggregate([
      { $group: { _id: null, billed: { $sum: '$amount' }, collected: { $sum: '$paid' } } },
    ]),
    DialysisSession.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Appointment.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]),
    Appointment.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Patient.aggregate([{ $group: { _id: '$gender', count: { $sum: 1 } } }]),
    Patient.aggregate([
      { $group: { _id: '$condition', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]),
    Invoice.aggregate([{ $group: { _id: '$status', count: { $sum: 1 }, amount: { $sum: '$amount' } } }]),
    Machine.aggregate([{ $group: { _id: '$state', count: { $sum: 1 } } }]),
    Invoice.aggregate([
      { $match: { date: { $gte: sixMonthsAgo } } },
      { $group: { _id: { y: { $year: '$date' }, m: { $month: '$date' } }, billed: { $sum: '$amount' }, collected: { $sum: '$paid' } } },
    ]),
    DialysisSession.aggregate([
      { $match: { date: { $gte: sixMonthsAgo } } },
      { $group: { _id: { y: { $year: '$date' }, m: { $month: '$date' } }, count: { $sum: 1 } } },
    ]),
    Appointment.aggregate([
      { $group: { _id: '$doctor', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]),
  ]);

  const billed = invoiceAgg[0]?.billed || 0;
  const collected = invoiceAgg[0]?.collected || 0;

  // Build 6-month label axis.
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({ key: `${d.getFullYear()}-${d.getMonth() + 1}`, label: MONTHS[d.getMonth()] });
  }
  const revMap = Object.fromEntries(revenueMonthlyAgg.map((d) => [`${d._id.y}-${d._id.m}`, d]));
  const sesMap = Object.fromEntries(sessionsMonthlyAgg.map((d) => [`${d._id.y}-${d._id.m}`, d.count]));

  const revenueTrend = {
    labels: months.map((m) => m.label),
    billed: months.map((m) => revMap[m.key]?.billed || 0),
    collected: months.map((m) => revMap[m.key]?.collected || 0),
  };
  const sessionsTrend = {
    labels: months.map((m) => m.label),
    values: months.map((m) => sesMap[m.key] || 0),
  };

  // Resolve top doctor names.
  const doctorIds = topDoctorAgg.map((d) => d._id).filter(Boolean);
  const doctors = await Doctor.find({ _id: { $in: doctorIds } }).select('name specialization').lean();
  const docMap = Object.fromEntries(doctors.map((d) => [String(d._id), d]));
  const topDoctors = topDoctorAgg
    .filter((d) => d._id)
    .map((d) => ({
      name: docMap[String(d._id)]?.name || 'Unknown',
      specialization: docMap[String(d._id)]?.specialization || '',
      count: d.count,
    }));

  const toMap = (agg) => Object.fromEntries(agg.map((a) => [a._id || 'Unknown', a.count]));

  return ok(
    res,
    {
      cards: {
        totalPatients,
        newPatientsThisMonth,
        totalDoctors,
        totalSessions,
        totalAppointments,
        billed,
        collected,
        outstanding: Math.max(0, billed - collected),
        collectionRate: billed > 0 ? Math.round((collected / billed) * 100) : 0,
      },
      revenueTrend,
      sessionsTrend,
      sessionStatus: toMap(sessionStatusAgg),
      appointmentsByType: toMap(apptTypeAgg),
      appointmentsByStatus: toMap(apptStatusAgg),
      patientsByGender: toMap(genderAgg),
      topConditions: conditionAgg.map((c) => ({ label: c._id || 'Unspecified', count: c.count })),
      invoicesByStatus: invoiceStatusAgg.map((i) => ({ status: i._id || 'Unknown', count: i.count, amount: i.amount })),
      machineState: toMap(machineStateAgg),
      topDoctors,
    },
    'Reports overview'
  );
});
