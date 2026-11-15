import { NextResponse } from 'next/server';
import { verifyOtp, invalidateOtp } from '../../../../lib/otpStore';
import dbConnect from '../../../../lib/dbConnect';
import User from '../../../../models/User';
import { successResponse, errorResponse } from '../../../../lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const { emailOrUsername, password, otp, isOtpLogin } = body;

    if (!emailOrUsername) {
      return errorResponse('Email or username is required', 400);
    }

    const email = emailOrUsername.toLowerCase().trim();

    // Case 1: OTP-based login
    if (isOtpLogin) {
      if (!otp) {
        return errorResponse('OTP is required for OTP login', 400);
      }
      const otpResult = await verifyOtp(email, otp, 'login');
      if (!otpResult.valid) {
        return errorResponse(otpResult.message, 400);
      }
      await invalidateOtp(email, 'login');

      return successResponse(
        {
          user: {
            name: email.split('@')[0],
            email,
            role: 'Event Host / Administrator',
            institution: 'HackPro Verified Host',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
          },
        },
        'Logged in successfully with OTP',
        200
      );
    }

    // Case 2: Password-based login
    if (!password) {
      return errorResponse('Password is required', 400);
    }

    // Check MongoDB if available
    let matchedUser = null;
    try {
      const db = await dbConnect();
      if (db) {
        matchedUser = await User.findOne({
          $or: [
            { email },
            { fullName: { $regex: new RegExp(`^${email}$`, 'i') } },
          ],
        });
      }
    } catch (e) {
      // fallback
    }

    if (matchedUser && matchedUser.password !== password) {
      return errorResponse('Invalid email or password', 401);
    }

    const userPayload = matchedUser
      ? {
          name: matchedUser.fullName,
          email: matchedUser.email,
          role: matchedUser.role,
          institution: matchedUser.institution,
          gender: matchedUser.gender || 'male',
          avatar: matchedUser.avatar || (matchedUser.gender === 'female' ? '/f.png' : '/m.png'),
        }
      : {
          name: email.includes('@') ? email.split('@')[0] : email,
          email: email.includes('@') ? email : `${email}@institution.edu`,
          role: 'Lead Organizer',
          institution: 'SRM Institute of Science & Tech',
          gender: 'male',
          avatar: '/m.png',
        };

    return successResponse({ user: userPayload }, 'Logged in successfully', 200);
  } catch (error) {
    console.error('❌ [API /api/auth/login] Error:', error);
    return errorResponse(error.message || 'Login failed', 500);
  }
}
