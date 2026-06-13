import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import { ok, created } from '../utils/apiResponse.js';
import Invoice from '../models/Invoice.js';
import { nextSeq } from '../services/idGenerator.js';

const POPULATE = { path: 'patient', select: 'name patientId phone' };

async function makeInvoiceId() {
  const year = new Date().getFullYear();
  const seq = await nextSeq('invoice');
  return `INV-${year}-${String(seq).padStart(4, '0')}`;
}

/** GET /api/invoices?status=&patient= */
export const listInvoices = asyncHandler(async (req, res) => {
  const { status, patient } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (patient) filter.patient = patient;
  const invoices = await Invoice.find(filter).populate(POPULATE).sort({ date: -1 });
  return ok(res, invoices, 'Invoices');
});

/** GET /api/invoices/:id */
export const getInvoice = asyncHandler(async (req, res) => {
  const invoice = await Invoice.findById(req.params.id).populate(POPULATE);
  if (!invoice) throw ApiError.notFound('Invoice not found');
  return ok(res, invoice, 'Invoice');
});

/** POST /api/invoices */
export const createInvoice = asyncHandler(async (req, res) => {
  const invoiceId = await makeInvoiceId();
  let invoice = await Invoice.create({ ...req.body, invoiceId });
  invoice = await invoice.populate(POPULATE);
  return created(res, invoice, 'Invoice created');
});

/** PUT /api/invoices/:id */
export const updateInvoice = asyncHandler(async (req, res) => {
  const invoice = await Invoice.findById(req.params.id);
  if (!invoice) throw ApiError.notFound('Invoice not found');
  Object.assign(invoice, req.body);
  await invoice.save(); // re-runs pre-validate to recompute totals/status
  await invoice.populate(POPULATE);
  return ok(res, invoice, 'Invoice updated');
});

/** PUT /api/invoices/:id/payment  { amount, mode } */
export const recordPayment = asyncHandler(async (req, res) => {
  const { amount, mode } = req.body;
  const pay = Number(amount);
  if (!pay || pay <= 0) throw ApiError.badRequest('Payment amount must be greater than 0');

  const invoice = await Invoice.findById(req.params.id);
  if (!invoice) throw ApiError.notFound('Invoice not found');

  invoice.paid = (invoice.paid || 0) + pay;
  if (mode) invoice.mode = mode;
  await invoice.save();
  await invoice.populate(POPULATE);
  return ok(res, invoice, 'Payment recorded');
});

/** DELETE /api/invoices/:id */
export const deleteInvoice = asyncHandler(async (req, res) => {
  const invoice = await Invoice.findByIdAndDelete(req.params.id);
  if (!invoice) throw ApiError.notFound('Invoice not found');
  return ok(res, null, 'Invoice deleted');
});
