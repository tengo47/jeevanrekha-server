import mongoose from 'mongoose';

export const PAYMENT_MODES = ['Cash', 'UPI', 'Card', 'Other', '—'];
export const INVOICE_STATUS = ['Paid', 'Partial', 'Pending'];

const itemSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    qty: { type: Number, default: 1, min: 1 },
    unitPrice: { type: Number, default: 0, min: 0 },
    amount: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const invoiceSchema = new mongoose.Schema(
  {
    invoiceId: { type: String, unique: true, index: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    date: { type: Date, default: Date.now, index: true },
    items: { type: [itemSchema], default: [] },
    amount: { type: Number, default: 0, min: 0 }, // total
    paid: { type: Number, default: 0, min: 0 },
    mode: { type: String, enum: PAYMENT_MODES, default: '—' },
    status: { type: String, enum: INVOICE_STATUS, default: 'Pending', index: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

/** Derive line amounts, total, and status before validation. */
invoiceSchema.pre('validate', function (next) {
  if (Array.isArray(this.items) && this.items.length) {
    this.items.forEach((it) => {
      it.amount = (it.qty || 1) * (it.unitPrice || 0);
    });
    this.amount = this.items.reduce((sum, it) => sum + it.amount, 0);
  }
  const paid = this.paid || 0;
  this.status = paid >= this.amount && this.amount > 0 ? 'Paid' : paid > 0 ? 'Partial' : 'Pending';
  next();
});

invoiceSchema.virtual('balance').get(function () {
  return Math.max(0, (this.amount || 0) - (this.paid || 0));
});

invoiceSchema.set('toJSON', { virtuals: true });
invoiceSchema.set('toObject', { virtuals: true });

const Invoice = mongoose.model('Invoice', invoiceSchema);
export default Invoice;
