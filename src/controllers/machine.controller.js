import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import Machine from '../models/Machine.js';
import DialysisSession from '../models/DialysisSession.js';
import { generateId } from '../services/idGenerator.js';

/** GET /api/machines */
export const listMachines = asyncHandler(async (req, res) => {
  const machines = await Machine.find({}).sort({ machineId: 1 }).lean();
  return ok(res, machines, 'Machines');
});

/** POST /api/machines */
export const createMachine = asyncHandler(async (req, res) => {
  const machineId = await generateId('machine');
  const machine = await Machine.create({ ...req.body, machineId });
  return created(res, machine, 'Machine added');
});

/** PUT /api/machines/:id */
export const updateMachine = asyncHandler(async (req, res) => {
  const machine = await Machine.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!machine) throw ApiError.notFound('Machine not found');
  return ok(res, machine, 'Machine updated');
});

/** DELETE /api/machines/:id */
export const deleteMachine = asyncHandler(async (req, res) => {
  const inUse = await DialysisSession.countDocuments({ machine: req.params.id, status: { $in: ['Scheduled', 'In Progress'] } });
  if (inUse > 0) throw ApiError.conflict('Cannot delete — machine has active/scheduled sessions');
  const machine = await Machine.findByIdAndDelete(req.params.id);
  if (!machine) throw ApiError.notFound('Machine not found');
  return ok(res, null, 'Machine deleted');
});
