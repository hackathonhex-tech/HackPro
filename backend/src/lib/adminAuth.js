import crypto from 'crypto';

const DEFAULT_ADMIN_EMAIL = 'sarvanan@hackpro.in';
const DEFAULT_ADMIN_PASSWORD = 'HackPro@Admin2026';
const DEFAULT_SECRET = 'hackpro_enterprise_jwt_secret_key_2026';

function getSecret() {
  return process.env.JWT_SECRET || DEFAULT_SECRET;
}

export function getAdminCredentials() {
  return {
    email: (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD,
  };
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(email, password) {
  const expected = getAdminCredentials();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');
  return safeEqual(cleanEmail, expected.email) && safeEqual(rawPassword, expected.password);
}

export function signAdminToken(email) {
  const payload = {
    email: String(email).trim().toLowerCase(),
    role: 'admin',
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');
  return {
    token: `${encoded}.${signature}`,
    expiresAt: payload.exp,
  };
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, signature] = token.split('.');
  if (!encoded || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');

  if (!safeEqual(signature, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || payload.role !== 'admin' || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function verifyAdminRequest(req) {
  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return verifyAdminToken(token);
}
