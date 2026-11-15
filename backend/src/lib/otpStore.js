import crypto from 'crypto';
import dbConnect from './dbConnect';
import OtpVerification from '../models/OtpVerification';

// Fast in-memory cache to ensure instant verification even before DB round-trips
const memoryOtpStore = new Map();

/**
 * Generate a cryptographically secure 6-digit numeric OTP
 */
export function generateOtpCode() {
  const num = crypto.randomInt(100000, 999999);
  return num.toString();
}

/**
 * Save OTP to both memory store and MongoDB
 */
export async function saveOtp(email, otp, purpose = 'signup') {
  const normalizedEmail = email.toLowerCase().trim();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

  // Store in memory cache
  const key = `${normalizedEmail}:${purpose}`;
  memoryOtpStore.set(key, {
    otp,
    expiresAt,
    verified: false,
    attempts: 0,
  });

  // Attempt to persist in MongoDB
  try {
    const db = await dbConnect();
    if (db) {
      await OtpVerification.deleteMany({ email: normalizedEmail, purpose });
      await OtpVerification.create({
        email: normalizedEmail,
        otp,
        purpose,
        expiresAt,
        verified: false,
      });
    }
  } catch (err) {
    console.warn('⚠️ [OTP Store] MongoDB write skipped (falling back to memory cache):', err.message);
  }

  return { email: normalizedEmail, expiresAt };
}

/**
 * Verify OTP
 */
export async function verifyOtp(email, inputOtp, purpose = 'signup') {
  const normalizedEmail = email.toLowerCase().trim();
  const key = `${normalizedEmail}:${purpose}`;
  const now = new Date();

  // Check in-memory store first
  const memoryRecord = memoryOtpStore.get(key);
  if (memoryRecord) {
    if (now > memoryRecord.expiresAt) {
      memoryOtpStore.delete(key);
      return { valid: false, message: 'OTP has expired. Please request a new one.' };
    }

    if (memoryRecord.attempts >= 5) {
      memoryOtpStore.delete(key);
      return { valid: false, message: 'Too many incorrect attempts. Please request a new OTP.' };
    }

    if (memoryRecord.otp !== inputOtp.trim()) {
      memoryRecord.attempts += 1;
      return { valid: false, message: 'Invalid OTP code. Please check and try again.' };
    }

    memoryRecord.verified = true;
    return { valid: true, message: 'OTP verified successfully.' };
  }

  // Fallback to MongoDB check
  try {
    const db = await dbConnect();
    if (db) {
      const record = await OtpVerification.findOne({
        email: normalizedEmail,
        purpose,
        expiresAt: { $gt: now },
      }).sort({ createdAt: -1 });

      if (!record) {
        return { valid: false, message: 'OTP expired or not found. Please request a new code.' };
      }

      if (record.otp !== inputOtp.trim()) {
        return { valid: false, message: 'Invalid OTP code. Please check and try again.' };
      }

      record.verified = true;
      await record.save();
      return { valid: true, message: 'OTP verified successfully.' };
    }
  } catch (err) {
    console.error('❌ [OTP Store] Verification error:', err.message);
  }

  return { valid: false, message: 'No active OTP verification found for this email.' };
}

/**
 * Invalidate OTP after successful consumption (e.g., password reset completed or registration finished)
 */
export async function invalidateOtp(email, purpose = 'signup') {
  const normalizedEmail = email.toLowerCase().trim();
  const key = `${normalizedEmail}:${purpose}`;
  memoryOtpStore.delete(key);

  try {
    const db = await dbConnect();
    if (db) {
      await OtpVerification.deleteMany({ email: normalizedEmail, purpose });
    }
  } catch (e) {
    // ignore
  }
}
