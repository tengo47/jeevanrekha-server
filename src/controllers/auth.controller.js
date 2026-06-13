import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import User from '../models/User.js';
import Patient from '../models/Patient.js';
import { generateId } from '../services/idGenerator.js';
import { issueTokens, verifyRefreshToken, signAccessToken } from '../services/token.service.js';

const REFRESH_COOKIE = 'refreshToken';
const cookieOpts = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7d
};

/**
 * POST /api/auth/register
 * Public self-registration — always creates a `patient` account.
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) throw ApiError.conflict('Email already registered');

  const user = new User({ name, email, phone, role: 'patient', password });
  await user.save();

  // Create the linked patient record so the portal has data to work with.
  const patientId = await generateId('patient');
  const patient = await Patient.create({ patientId, name, phone, status: 'Active', userRef: user._id });
  user.patientRef = patient._id;
  await user.save();

  const { accessToken, refreshToken } = issueTokens(user);
  res.cookie(REFRESH_COOKIE, refreshToken, cookieOpts);
  return created(res, { user: user.toSafeJSON(), accessToken }, 'Account created');
});

/**
 * POST /api/auth/login
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) throw ApiError.unauthorized('Invalid email or password');
  if (user.status !== 'Active') throw ApiError.forbidden('Account is inactive');

  const match = await user.comparePassword(password);
  if (!match) throw ApiError.unauthorized('Invalid email or password');

  const { accessToken, refreshToken } = issueTokens(user);
  res.cookie(REFRESH_COOKIE, refreshToken, cookieOpts);
  return ok(res, { user: user.toSafeJSON(), accessToken }, 'Logged in');
});

/**
 * POST /api/auth/refresh — rotates a new access token from the refresh cookie.
 */
export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (!token) throw ApiError.unauthorized('No refresh token');

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw ApiError.unauthorized('Invalid refresh token');
  }

  const user = await User.findById(payload.sub);
  if (!user || user.status !== 'Active') throw ApiError.unauthorized('User unavailable');

  return ok(res, { accessToken: signAccessToken(user) }, 'Token refreshed');
});

/**
 * POST /api/auth/logout
 */
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie(REFRESH_COOKIE, { ...cookieOpts, maxAge: undefined });
  return ok(res, null, 'Logged out');
});

/**
 * GET /api/auth/me
 */
export const me = asyncHandler(async (req, res) => {
  return ok(res, { user: req.user }, 'Current user');
});
