import { NextResponse } from 'next/server';
import { verifyOtp, invalidateOtp } from '../../../../lib/otpStore';
import dbConnect from '../../../../lib/dbConnect';
import User from '../../../../models/User';
import { successResponse, errorResponse } from '../../../../lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, otp, newPassword } = body;

    if (!email || !otp || !newPassword) {
      return errorResponse('Email, OTP code, and new password are required', 400);
    }

    if (newPassword.length < 6) {
      return errorResponse('Password must be at least 6 characters long', 400);
    }

    // 1. Verify OTP
    const otpResult = await verifyOtp(email, otp, 'forgot_password');
    if (!otpResult.valid) {
      return errorResponse(otpResult.message, 400);
    }

    // 2. Invalidate OTP
    await invalidateOtp(email, 'forgot_password');

    // 3. Update password in MongoDB if connected
    try {
      const db = await dbConnect();
      if (db) {
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (user) {
          user.password = newPassword;
          await user.save();
        }
      }
    } catch (dbErr) {
      console.warn('⚠️ [Reset Password API] DB skipped:', dbErr.message);
    }

    return successResponse(
      { email, reset: true },
      'Your password has been successfully updated. You can now sign in.',
      200
    );
  } catch (error) {
    console.error('❌ [API /api/auth/reset-password] Error:', error);
    return errorResponse(error.message || 'Password reset failed', 500);
  }
}
