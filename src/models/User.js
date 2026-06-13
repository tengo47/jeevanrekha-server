import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

export const ROLES = ['admin', 'doctor', 'staff', 'patient'];
const AVATAR_COLORS = ['blue', 'green', 'navy', 'amber'];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    phone: { type: String, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'patient', index: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
    avatarColor: { type: String, enum: AVATAR_COLORS, default: 'blue' },
    // optional links to domain records
    doctorRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    patientRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  },
  { timestamps: true }
);

// Virtual `password` setter — hashes on assignment.
userSchema.virtual('password').set(function (plain) {
  this._plainPassword = plain;
});

// Hash before validation so the required `passwordHash` is populated in time.
userSchema.pre('validate', async function (next) {
  if (this._plainPassword) {
    this.passwordHash = await bcrypt.hash(this._plainPassword, 10);
    this._plainPassword = undefined;
  }
  next();
});

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

userSchema.methods.toSafeJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

const User = mongoose.model('User', userSchema);
export default User;
