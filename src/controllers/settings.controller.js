import asyncHandler from '../utils/asyncHandler.js';
import { ok } from '../utils/apiResponse.js';
import Setting from '../models/Setting.js';

/** Returns the singleton settings document, creating defaults on first access. */
export async function getSettingsDoc() {
  let s = await Setting.findOne({ key: 'clinic' });
  if (!s) s = await Setting.create({ key: 'clinic' });
  return s;
}

/** GET /api/settings — full settings (admin/staff). */
export const getSettings = asyncHandler(async (req, res) => {
  const s = await getSettingsDoc();
  return ok(res, s, 'Settings');
});

/** PUT /api/settings — update settings (admin only). */
export const updateSettings = asyncHandler(async (req, res) => {
  const allowed = [
    'clinicName',
    'tagline',
    'email',
    'phone',
    'emergencyPhone',
    'address',
    'timings',
    'sessionRate',
    'consultationRate',
    'gstPercent',
    'currency',
    'allowOnlineBooking',
    'allowSelfRegister',
    'notifyOnBooking',
  ];
  const patch = {};
  for (const k of allowed) {
    if (req.body[k] !== undefined) patch[k] = req.body[k];
  }
  const s = await Setting.findOneAndUpdate({ key: 'clinic' }, patch, {
    new: true,
    upsert: true,
    runValidators: true,
    setDefaultsOnInsert: true,
  });
  return ok(res, s, 'Settings updated');
});
