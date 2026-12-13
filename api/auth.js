import {
  buildAuthCookie,
  createAuthToken,
  isAuthenticated,
  verifyPassword
} from '../lib/auth.js';

export async function GET(request) {
  return Response.json(
    { ok: true, authenticated: isAuthenticated(request) },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));

    if (body && body.action === 'logout') {
      return Response.json(
        { ok: true, authenticated: false },
        {
          headers: {
            'Cache-Control': 'no-store, max-age=0',
            'Set-Cookie': buildAuthCookie(request, '', 0)
          }
        }
      );
    }

    const password = typeof body?.password === 'string' ? body.password : '';
    if (!verifyPassword(password)) {
      return Response.json(
        { ok: false, error: 'Password salah. Silakan coba lagi.' },
        {
          status: 401,
          headers: { 'Cache-Control': 'no-store, max-age=0' }
        }
      );
    }

    const token = createAuthToken();
    return Response.json(
      { ok: true, authenticated: true, token },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
          'Set-Cookie': buildAuthCookie(request, token, 24 * 60 * 60)
        }
      }
    );
  } catch (error) {
    console.error('Auth error:', error);
    return Response.json({ ok: false, error: 'Gagal memproses autentikasi' }, { status: 500 });
  }
}
