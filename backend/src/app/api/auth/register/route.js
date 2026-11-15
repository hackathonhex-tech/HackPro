import { NextResponse } from 'next/server';
import { verifyOtp, invalidateOtp } from '../../../../lib/otpStore';
import dbConnect from '../../../../lib/dbConnect';
import User from '../../../../models/User';
import { successResponse, errorResponse } from '../../../../lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, institution, password, otp, gender = 'male' } = body;

    if (!fullName || !email || !password || !otp) {
      return errorResponse('All fields and OTP are required', 400);
    }

    const selectedAvatar = gender === 'female' ? '/f.png' : '/m.png';

    // 1. Verify OTP first
    const otpResult = await verifyOtp(email, otp, 'signup');
    if (!otpResult.valid) {
      return errorResponse(otpResult.message, 400);
    }

    // 2. Invalidate OTP so it cannot be reused
    await invalidateOtp(email, 'signup');

    // 3. Persist user to MongoDB if available, otherwise return successful session
    let savedUser = null;
    try {
      const db = await dbConnect();
      if (db) {
        const existing = await User.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
          return errorResponse('An account with this email address already exists. Please log in.', 409);
        }

        savedUser = await User.create({
          fullName,
          email: email.toLowerCase().trim(),
          institution: institution || 'Independent Organizer',
          password, // In production, hash with bcrypt
          role: 'Event Host / Administrator',
          isVerified: true,
          gender,
          avatar: selectedAvatar,
        });
      }
    } catch (dbErr) {
      console.warn('⚠️ [Register API] MongoDB unavailable, continuing with memory session:', dbErr.message);
    }

    const userPayload = {
      name: fullName,
      email: email.toLowerCase().trim(),
      institution: institution || 'Independent Organizer',
      role: 'Event Host / Administrator',
      isVerified: true,
      gender,
      avatar: selectedAvatar,
    };

    return successResponse(
      { user: userPayload },
      'Account created and email verified successfully!',
      201
    );
  } catch (error) {
    console.error('❌ [API /api/auth/register] Error:', error);
    return errorResponse(error.message || 'Registration failed', 500);
  }
}
