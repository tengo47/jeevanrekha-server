/* Demo dataset for Jeevan Rekha Dialysis — mirrors the approved demo (js/data.js). */

export const doctors = [
  { doctorId: 'DOC-01', name: 'Dr. Anil Mehrotra', specialization: 'Senior Nephrologist', qualification: 'MBBS, MD (Medicine), DM (Nephrology)', experience: '18 yrs', phone: '+91 98990 11223', timings: 'Mon–Sat · 9:00 AM – 2:00 PM', status: 'Available', color: 'blue' },
  { doctorId: 'DOC-02', name: 'Dr. Priya Saxena', specialization: 'Nephrologist', qualification: 'MBBS, MD, DNB (Nephrology)', experience: '11 yrs', phone: '+91 97880 22334', timings: 'Mon–Sat · 11:00 AM – 5:00 PM', status: 'Available', color: 'green' },
  { doctorId: 'DOC-03', name: 'Dr. Sandeep Tripathi', specialization: 'Nephrologist', qualification: 'MBBS, DM (Nephrology)', experience: '9 yrs', phone: '+91 96770 33445', timings: 'Mon · Wed · Fri · 4:00 PM – 8:00 PM', status: 'On Rounds', color: 'navy' },
  { doctorId: 'DOC-04', name: 'Dr. Neha Agarwal', specialization: 'Duty Medical Officer', qualification: 'MBBS', experience: '5 yrs', phone: '+91 95660 44556', timings: 'Daily · 8:00 AM – 4:00 PM', status: 'Available', color: 'amber' },
  { doctorId: 'DOC-05', name: 'Dr. Vikas Chauhan', specialization: 'Duty Medical Officer', qualification: 'MBBS, PGDCC', experience: '7 yrs', phone: '+91 94550 55667', timings: 'Daily · 4:00 PM – 12:00 AM', status: 'Off Duty', color: 'blue' },
];

export const patients = [
  { patientId: 'JRD-1001', name: 'Ramesh Kumar Gupta', age: 58, gender: 'Male', blood: 'B+', phone: '+91 98765 12340', address: '12, New Palam Vihar Ph-2, Gurugram', condition: 'CKD Stage 5', doctorName: 'Dr. Anil Mehrotra', schedule: 'Mon · Wed · Fri', emergencyContact: 'Sunita Gupta (Wife) — +91 98765 12341', lastVisit: '10 Jun 2026', registeredAt: '14 Aug 2024', status: 'Active', weight: '62.5 kg', accessType: 'AV Fistula (Left arm)' },
  { patientId: 'JRD-1002', name: 'Shabana Khatoon', age: 49, gender: 'Female', blood: 'O+', phone: '+91 99887 22110', address: '45, Sector 110, Gurugram', condition: 'CKD Stage 5', doctorName: 'Dr. Priya Saxena', schedule: 'Tue · Thu · Sat', emergencyContact: 'Imran Khan (Son) — +91 99887 22111', lastVisit: '11 Jun 2026', registeredAt: '02 Jan 2025', status: 'Active', weight: '55.0 kg', accessType: 'AV Fistula (Right arm)' },
  { patientId: 'JRD-1003', name: 'Harvinder Singh', age: 63, gender: 'Male', blood: 'A+', phone: '+91 97654 33220', address: '8, Sector 109, Gurugram', condition: 'Diabetic Nephropathy', doctorName: 'Dr. Anil Mehrotra', schedule: 'Mon · Wed · Fri', emergencyContact: 'Gurpreet Kaur (Daughter) — +91 97654 33221', lastVisit: '10 Jun 2026', registeredAt: '22 Mar 2024', status: 'Active', weight: '71.2 kg', accessType: 'Perm Cath' },
  { patientId: 'JRD-1004', name: 'Meena Devi Verma', age: 54, gender: 'Female', blood: 'AB+', phone: '+91 96543 44330', address: '33, Palam Vihar, Gurugram', condition: 'Hypertensive Nephropathy', doctorName: 'Dr. Priya Saxena', schedule: 'Tue · Thu · Sat', emergencyContact: 'Rakesh Verma (Husband) — +91 96543 44331', lastVisit: '09 Jun 2026', registeredAt: '11 Nov 2024', status: 'Active', weight: '58.8 kg', accessType: 'AV Fistula (Left arm)' },
  { patientId: 'JRD-1005', name: 'Abdul Rashid Siddiqui', age: 67, gender: 'Male', blood: 'B-', phone: '+91 95432 55440', address: '21, Sector 104, Gurugram', condition: 'CKD Stage 5', doctorName: 'Dr. Sandeep Tripathi', schedule: 'Mon · Wed · Fri', emergencyContact: 'Farhan Siddiqui (Son) — +91 95432 55441', lastVisit: '10 Jun 2026', registeredAt: '05 Jun 2023', status: 'Active', weight: '64.0 kg', accessType: 'AV Graft' },
  { patientId: 'JRD-1006', name: 'Kavita Srivastava', age: 41, gender: 'Female', blood: 'O-', phone: '+91 94321 66550', address: '67, Sector 105, Gurugram', condition: 'Lupus Nephritis', doctorName: 'Dr. Priya Saxena', schedule: 'Tue · Thu · Sat', emergencyContact: 'Amit Srivastava (Husband) — +91 94321 66551', lastVisit: '11 Jun 2026', registeredAt: '19 Feb 2025', status: 'Active', weight: '51.4 kg', accessType: 'AV Fistula (Right arm)' },
  { patientId: 'JRD-1007', name: 'Dinesh Chandra Yadav', age: 60, gender: 'Male', blood: 'A-', phone: '+91 93210 77660', address: '5, Dharampur, Gurugram', condition: 'CKD Stage 4', doctorName: 'Dr. Anil Mehrotra', schedule: 'Wed · Sat', emergencyContact: 'Rekha Yadav (Wife) — +91 93210 77661', lastVisit: '07 Jun 2026', registeredAt: '28 Sep 2025', status: 'Active', weight: '69.5 kg', accessType: 'AV Fistula (Left arm)' },
  { patientId: 'JRD-1008', name: 'Pushpa Rani Mishra', age: 72, gender: 'Female', blood: 'B+', phone: '+91 92109 88770', address: '14, Sector 102, Gurugram', condition: 'CKD Stage 5', doctorName: 'Dr. Sandeep Tripathi', schedule: 'Mon · Wed · Fri', emergencyContact: 'Alok Mishra (Son) — +91 92109 88771', lastVisit: '10 Jun 2026', registeredAt: '16 Jul 2023', status: 'Active', weight: '49.8 kg', accessType: 'Perm Cath' },
  { patientId: 'JRD-1009', name: 'Mohd. Salim Ansari', age: 52, gender: 'Male', blood: 'O+', phone: '+91 91098 99880', address: '29, Sector 37D, Gurugram', condition: 'Diabetic Nephropathy', doctorName: 'Dr. Sandeep Tripathi', schedule: 'Tue · Thu · Sat', emergencyContact: 'Nazia Ansari (Wife) — +91 91098 99881', lastVisit: '09 Jun 2026', registeredAt: '03 Apr 2025', status: 'Active', weight: '66.3 kg', accessType: 'AV Fistula (Right arm)' },
  { patientId: 'JRD-1010', name: 'Sushila Bajpai', age: 65, gender: 'Female', blood: 'A+', phone: '+91 90987 11220', address: '52, Sector 108, Gurugram', condition: 'CKD Stage 5', doctorName: 'Dr. Anil Mehrotra', schedule: 'Tue · Thu · Sat', emergencyContact: 'Vivek Bajpai (Son) — +91 90987 11221', lastVisit: '04 Jun 2026', registeredAt: '12 Dec 2023', status: 'Inactive', weight: '53.1 kg', accessType: 'AV Fistula (Left arm)' },
  { patientId: 'JRD-1011', name: 'Rajendra Prasad Tiwari', age: 70, gender: 'Male', blood: 'AB-', phone: '+91 89876 22330', address: '9, Sector 106, Gurugram', condition: 'Polycystic Kidney Disease', doctorName: 'Dr. Priya Saxena', schedule: 'Mon · Wed · Fri', emergencyContact: 'Shanti Tiwari (Wife) — +91 89876 22331', lastVisit: '10 Jun 2026', registeredAt: '25 Oct 2024', status: 'Active', weight: '60.7 kg', accessType: 'AV Graft' },
  { patientId: 'JRD-1012', name: 'Geeta Kumari Rawat', age: 45, gender: 'Female', blood: 'B+', phone: '+91 88765 33440', address: '73, Sector 111, Gurugram', condition: 'CKD Stage 4', doctorName: 'Dr. Sandeep Tripathi', schedule: 'Wed · Sat', emergencyContact: 'Mahesh Rawat (Husband) — +91 88765 33441', lastVisit: '07 Jun 2026', registeredAt: '30 Jan 2026', status: 'Active', weight: '57.6 kg', accessType: 'AV Fistula (Right arm)' },
];

// day = day-of-month in June 2026 (the demo month).
export const appointments = [
  { apptId: 'APT-2041', pid: 'JRD-1002', doctorName: 'Dr. Priya Saxena', day: 11, time: '09:30 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2042', pid: 'JRD-1006', doctorName: 'Dr. Priya Saxena', day: 11, time: '10:00 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2043', pid: 'JRD-1009', doctorName: 'Dr. Sandeep Tripathi', day: 11, time: '10:30 AM', type: 'Dialysis Session', status: 'Pending' },
  { apptId: 'APT-2044', pid: 'JRD-1004', doctorName: 'Dr. Priya Saxena', day: 11, time: '02:00 PM', type: 'Consultation', status: 'Confirmed' },
  { apptId: 'APT-2045', pid: 'JRD-1007', doctorName: 'Dr. Anil Mehrotra', day: 11, time: '03:30 PM', type: 'Follow-up', status: 'Pending' },
  { apptId: 'APT-2046', pid: 'JRD-1001', doctorName: 'Dr. Anil Mehrotra', day: 12, time: '09:00 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2047', pid: 'JRD-1003', doctorName: 'Dr. Anil Mehrotra', day: 12, time: '09:30 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2048', pid: 'JRD-1005', doctorName: 'Dr. Sandeep Tripathi', day: 12, time: '10:00 AM', type: 'Dialysis Session', status: 'Pending' },
  { apptId: 'APT-2049', pid: 'JRD-1008', doctorName: 'Dr. Sandeep Tripathi', day: 12, time: '11:00 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2050', pid: 'JRD-1011', doctorName: 'Dr. Priya Saxena', day: 12, time: '12:00 PM', type: 'Consultation', status: 'Confirmed' },
  { apptId: 'APT-2051', pid: 'JRD-1012', doctorName: 'Dr. Sandeep Tripathi', day: 13, time: '09:30 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2052', pid: 'JRD-1002', doctorName: 'Dr. Priya Saxena', day: 13, time: '10:00 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2053', pid: 'JRD-1006', doctorName: 'Dr. Priya Saxena', day: 13, time: '11:30 AM', type: 'Follow-up', status: 'Pending' },
  { apptId: 'APT-2054', pid: 'JRD-1010', doctorName: 'Dr. Anil Mehrotra', day: 15, time: '10:00 AM', type: 'Consultation', status: 'Pending' },
  { apptId: 'APT-2055', pid: 'JRD-1001', doctorName: 'Dr. Anil Mehrotra', day: 15, time: '09:00 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2056', pid: 'JRD-1003', doctorName: 'Dr. Anil Mehrotra', day: 10, time: '09:30 AM', type: 'Dialysis Session', status: 'Completed' },
  { apptId: 'APT-2057', pid: 'JRD-1008', doctorName: 'Dr. Sandeep Tripathi', day: 10, time: '11:00 AM', type: 'Dialysis Session', status: 'Completed' },
  { apptId: 'APT-2058', pid: 'JRD-1007', doctorName: 'Dr. Anil Mehrotra', day: 9, time: '03:00 PM', type: 'Consultation', status: 'Cancelled' },
  { apptId: 'APT-2059', pid: 'JRD-1004', doctorName: 'Dr. Priya Saxena', day: 16, time: '09:30 AM', type: 'Dialysis Session', status: 'Confirmed' },
  { apptId: 'APT-2060', pid: 'JRD-1009', doctorName: 'Dr. Sandeep Tripathi', day: 16, time: '10:30 AM', type: 'Dialysis Session', status: 'Pending' },
];

export const machines = [
  { machineId: 'M-01', name: 'Fresenius 4008S', state: 'busy' },
  { machineId: 'M-02', name: 'Fresenius 4008S', state: 'busy' },
  { machineId: 'M-03', name: 'Nipro Surdial 55+', state: 'busy' },
  { machineId: 'M-04', name: 'Nipro Surdial 55+', state: 'free' },
  { machineId: 'M-05', name: 'B.Braun Dialog+', state: 'busy' },
  { machineId: 'M-06', name: 'B.Braun Dialog+', state: 'maint' },
];

// Dialysis sessions — dated to "today" so the live floor view is populated.
export const sessions = [
  { sessionId: 'DS-3101', pid: 'JRD-1002', machineId: 'M-01', doctorName: 'Dr. Priya Saxena', technician: 'Suresh Pal', start: '09:30 AM', duration: '4 hrs', progress: 78, status: 'In Progress', vitals: { preBP: '150/92', postBP: '', preWeight: '56.8 kg', postWeight: '', pulse: '84 bpm', ufGoal: '2.4 L', bloodFlow: '300 mL/min' } },
  { sessionId: 'DS-3102', pid: 'JRD-1006', machineId: 'M-02', doctorName: 'Dr. Priya Saxena', technician: 'Suresh Pal', start: '10:00 AM', duration: '4 hrs', progress: 64, status: 'In Progress', vitals: { preBP: '138/86', postBP: '', preWeight: '52.9 kg', postWeight: '', pulse: '78 bpm', ufGoal: '1.8 L', bloodFlow: '280 mL/min' } },
  { sessionId: 'DS-3103', pid: 'JRD-1009', machineId: 'M-03', doctorName: 'Dr. Sandeep Tripathi', technician: 'Anita Kushwaha', start: '10:30 AM', duration: '4 hrs', progress: 51, status: 'In Progress', vitals: { preBP: '162/98', postBP: '', preWeight: '68.1 kg', postWeight: '', pulse: '88 bpm', ufGoal: '2.8 L', bloodFlow: '320 mL/min' } },
  { sessionId: 'DS-3104', pid: 'JRD-1004', machineId: 'M-05', doctorName: 'Dr. Priya Saxena', technician: 'Anita Kushwaha', start: '11:00 AM', duration: '4 hrs', progress: 36, status: 'In Progress', vitals: { preBP: '144/90', postBP: '', preWeight: '60.2 kg', postWeight: '', pulse: '81 bpm', ufGoal: '2.0 L', bloodFlow: '300 mL/min' } },
  { sessionId: 'DS-3105', pid: 'JRD-1001', machineId: 'M-04', doctorName: 'Dr. Anil Mehrotra', technician: 'Suresh Pal', start: '02:30 PM', duration: '4 hrs', progress: 0, status: 'Scheduled', vitals: { preBP: '', postBP: '', preWeight: '', postWeight: '', pulse: '', ufGoal: '2.5 L', bloodFlow: '' } },
  { sessionId: 'DS-3106', pid: 'JRD-1003', machineId: 'M-01', doctorName: 'Dr. Anil Mehrotra', technician: 'Anita Kushwaha', start: '02:30 PM', duration: '4 hrs', progress: 0, status: 'Scheduled', vitals: { preBP: '', postBP: '', preWeight: '', postWeight: '', pulse: '', ufGoal: '3.0 L', bloodFlow: '' } },
  { sessionId: 'DS-3107', pid: 'JRD-1008', machineId: 'M-02', doctorName: 'Dr. Sandeep Tripathi', technician: 'Suresh Pal', start: '06:00 AM', duration: '4 hrs', progress: 100, status: 'Completed', vitals: { preBP: '156/94', postBP: '132/82', preWeight: '51.6 kg', postWeight: '49.9 kg', pulse: '76 bpm', ufGoal: '1.7 L', bloodFlow: '260 mL/min' } },
  { sessionId: 'DS-3108', pid: 'JRD-1005', machineId: 'M-03', doctorName: 'Dr. Sandeep Tripathi', technician: 'Anita Kushwaha', start: '06:00 AM', duration: '4 hrs', progress: 100, status: 'Completed', vitals: { preBP: '148/88', postBP: '128/80', preWeight: '66.0 kg', postWeight: '64.1 kg', pulse: '72 bpm', ufGoal: '1.9 L', bloodFlow: '300 mL/min' } },
];

export const invoices = [
  { invoiceId: 'INV-2026-0541', pid: 'JRD-1002', date: '11 Jun 2026', description: 'Dialysis Session ×1', amount: 2200, paid: 2200, mode: 'UPI' },
  { invoiceId: 'INV-2026-0540', pid: 'JRD-1006', date: '11 Jun 2026', description: 'Dialysis Session ×1, Erythropoietin Inj.', amount: 3450, paid: 0, mode: '—' },
  { invoiceId: 'INV-2026-0539', pid: 'JRD-1008', date: '11 Jun 2026', description: 'Dialysis Session ×1', amount: 2200, paid: 2200, mode: 'Cash' },
  { invoiceId: 'INV-2026-0538', pid: 'JRD-1005', date: '11 Jun 2026', description: 'Dialysis Session ×1, Iron Sucrose Inj.', amount: 2850, paid: 1500, mode: 'Cash' },
  { invoiceId: 'INV-2026-0537', pid: 'JRD-1001', date: '10 Jun 2026', description: 'Dialysis Session ×1', amount: 2200, paid: 2200, mode: 'UPI' },
  { invoiceId: 'INV-2026-0536', pid: 'JRD-1003', date: '10 Jun 2026', description: 'Dialysis Session ×1, Consultation', amount: 2700, paid: 2700, mode: 'Card' },
  { invoiceId: 'INV-2026-0535', pid: 'JRD-1011', date: '10 Jun 2026', description: 'Dialysis Session ×1', amount: 2200, paid: 0, mode: '—' },
  { invoiceId: 'INV-2026-0534', pid: 'JRD-1004', date: '09 Jun 2026', description: 'Consultation, Dialysis Session ×1', amount: 2700, paid: 2700, mode: 'UPI' },
  { invoiceId: 'INV-2026-0533', pid: 'JRD-1009', date: '09 Jun 2026', description: 'Dialysis Session ×1', amount: 2200, paid: 2200, mode: 'Cash' },
  { invoiceId: 'INV-2026-0532', pid: 'JRD-1007', date: '07 Jun 2026', description: 'Dialysis Session ×1, Erythropoietin Inj.', amount: 3450, paid: 3450, mode: 'UPI' },
  { invoiceId: 'INV-2026-0531', pid: 'JRD-1012', date: '07 Jun 2026', description: 'Dialysis Session ×1', amount: 2200, paid: 1000, mode: 'Cash' },
  { invoiceId: 'INV-2026-0530', pid: 'JRD-1010', date: '04 Jun 2026', description: 'Consultation', amount: 500, paid: 500, mode: 'Cash' },
];
