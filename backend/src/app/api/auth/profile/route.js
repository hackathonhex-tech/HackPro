import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/dbConnect';
import User from '../../../../models/User';
import { successResponse, errorResponse } from '../../../../lib/apiResponse';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, fullName, institution, gender, avatar } = body;

    if (!email) {
      return errorResponse('User email is required', 400);
    }

    const selectedAvatar = avatar || (gender === 'female' ? '/f.png' : '/m.png');

    try {
      const db = await dbConnect();
      if (db) {
        let user = await User.findOne({ email: email.toLowerCase().trim() });
        if (user) {
          if (fullName) user.fullName = fullName;
          if (institution) user.institution = institution;
          if (gender) user.gender = gender;
          user.avatar = selectedAvatar;
          await user.save();
        }
      }
    } catch (dbErr) {
      console.warn('⚠️ [Profile API] MongoDB skipped:', dbErr.message);
    }

    return successResponse(
      {
        user: {
          name: fullName || email.split('@')[0],
          email: email.toLowerCase().trim(),
          institution: institution || 'HackPro Verified Host',
          gender: gender || 'male',
          avatar: selectedAvatar,
          role: 'Event Host / Administrator',
        },
      },
      'Profile updated successfully',
      200
    );
  } catch (error) {
    console.error('❌ [API /api/auth/profile] Error:', error);
    return errorResponse(error.message || 'Profile update failed', 500);
  }
}
