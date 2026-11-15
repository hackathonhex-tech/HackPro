import { NextResponse } from 'next/server';
import { generateOtpCode, saveOtp } from '../../../../lib/otpStore';
import { sendOtpEmail } from '../../../../lib/brevoService';
import { successResponse, errorResponse } from '../../../../lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, fullName, purpose = 'signup' } = body;

    if (!email || !email.includes('@')) {
      return errorResponse('A valid email address is required', 400);
    }

    const validPurposes = ['signup', 'login', 'forgot_password'];
    if (!validPurposes.includes(purpose)) {
      return errorResponse('Invalid OTP purpose specified', 400);
    }

    // 1. Generate 6-digit OTP
    const otp = generateOtpCode();

    // 2. Persist OTP in store with 10m TTL
    await saveOtp(email, otp, purpose);

    // 3. Dispatch via Brevo Transactional Email Service
    await sendOtpEmail({
      toEmail: email,
      toName: fullName || email.split('@')[0],
      otp,
      purpose,
    });

    return successResponse(
      { email, purpose, expiresInSeconds: 600 },
      `Verification code successfully sent to ${email}`,
      200
    );
  } catch (error) {
    console.error('❌ [API /api/auth/send-otp] Error:', error);
    return errorResponse(error.message || 'Failed to dispatch verification email', 500);
  }
}
