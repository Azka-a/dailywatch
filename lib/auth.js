import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'dw_report_auth';
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

function getExpectedPassword() {
  return process.env.REPORT_PASSWORD || 'admin12345';
}

function getSigningSecret() {
  return (
    process.env.REPORT_AUTH_SECRET ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    'dailywatch-report-signing-key-2026'
  );
}

function sha256(value) {
  return createHash('sha256').update(String(value)).digest();
}

/** Verify a submitted password against the configured report password in constant time. */
export function verifyPassword(candidate) {
  if (typeof candidate !== 'string' || !candidate) return false;
  return timingSafeEqual(sha256(candidate), sha256(getExpectedPassword()));
}

function signExpiry(expiresAtMs) {
  return createHmac('sha256', getSigningSecret())
    .update(String(expiresAtMs))
    .digest('hex');
}

/** Issue a short-lived HMAC-signed session token for accessing report data. */
export function createAuthToken() {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  return `${expiresAt}.${signExpiry(expiresAt)}`;
}

/** Validate a signed token string and ensure it has not expired. */
export function verifyAuthToken(token) {
  if (typeof token !== 'string') return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;

  const expiresStr = token.slice(0, dotIdx);
  const signature = token.slice(dotIdx + 1);
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;

  const expectedSig = signExpiry(expiresAt);
  if (signature.length !== expectedSig.length) return false;

  try {
    return timingSafeEqual(Buffer.from(signature, 'utf8'), Buffer.from(expectedSig, 'utf8'));
  } catch {
    return false;
  }
}

function parseCookie(cookieHeader, name) {
  if (!cookieHeader) return '';
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const eqIdx = pair.indexOf('=');
    if (eqIdx === -1) continue;
    const key = pair.slice(0, eqIdx).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(eqIdx + 1).trim());
    }
  }
  return '';
}

/** Check whether an incoming Request carries a valid report session cookie or token header. */
export function isAuthenticated(request) {
  const cookieToken = parseCookie(request.headers.get('cookie'), COOKIE_NAME);
  if (verifyAuthToken(cookieToken)) return true;

  const headerToken = request.headers.get('x-report-token') || '';
  return verifyAuthToken(headerToken);
}

/** Build a Set-Cookie header value for setting or clearing the report session cookie. */
export function buildAuthCookie(request, token, maxAgeSeconds) {
  const proto = request.headers.get('x-forwarded-proto') || '';
  const isHttps = proto === 'https' || request.url.startsWith('https://');
  const secureFlag = isHttps ? '; Secure' : '';
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax${secureFlag}; Max-Age=${maxAgeSeconds}`;
}
