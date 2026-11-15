import { NextResponse } from 'next/server';
import { verifyOtp } from '../../../../lib/otpStore';
import { successResponse, errorResponse } from '../../../../lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, otp, purpose = 'signup' } = body;

    if (!email || !otp) {
      return errorResponse('Email and OTP code are required', 400);
    }

    const result = await verifyOtp(email, otp, purpose);

    if (!result.valid) {
      return errorResponse(result.message, 400);
    }

    return successResponse(
      { email, verified: true, purpose },
      result.message,
      200
    );
  } catch (error) {
    console.error('❌ [API /api/auth/verify-otp] Error:', error);
    return errorResponse(error.message || 'Internal verification error', 500);
  }
}
