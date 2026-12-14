import { successResponse, errorResponse } from '@/lib/apiResponse';
import {
  verifyAdminCredentials,
  signAdminToken,
  verifyAdminRequest,
} from '@/lib/adminAuth';

export async function GET(req) {
  const session = verifyAdminRequest(req);
  if (!session) {
    return errorResponse('Admin authorization required.', 401);
  }
  return successResponse(
    { email: session.email, role: 'admin', expiresAt: session.exp },
    'Admin session valid'
  );
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body || {};

    if (!email || !password) {
      return errorResponse('Admin email and password are required.', 400);
    }

    if (!verifyAdminCredentials(email, password)) {
      return errorResponse('Invalid admin email or password. Access denied.', 401);
    }

    const { token, expiresAt } = signAdminToken(email);

    return successResponse(
      {
        token,
        email: String(email).trim().toLowerCase(),
        role: 'admin',
        name: 'HackPro Administrator',
        expiresAt,
      },
      'Admin login verified successfully.'
    );
  } catch (error) {
    return errorResponse(error.message || 'Authentication error', 500);
  }
}
