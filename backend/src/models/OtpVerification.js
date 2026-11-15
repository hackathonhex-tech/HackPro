import mongoose from 'mongoose';

const OtpVerificationSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    otp: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      enum: ['signup', 'login', 'forgot_password'],
      default: 'signup',
    },
    verified: {
      type: Boolean,
      default: false,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // TTL index auto-deletes document when expiresAt is reached
    },
  },
  { timestamps: true }
);

export default mongoose.models.OtpVerification || mongoose.model('OtpVerification', OtpVerificationSchema);
