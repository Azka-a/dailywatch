import { put } from '@vercel/blob';

const ALLOWED_TYPES = new Set([
  'visit',
  'interact',
  'click_tiktok',
  'click_instagram',
  'click_whatsapp',
  'product_view'
]);

const ALLOWED_DEVICES = new Set(['mobile', 'tablet', 'desktop']);

function sanitizeSlug(value, fallback = 'none', maxLen = 32) {
  if (typeof value !== 'string') return fallback;
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen);
  return cleaned || fallback;
}

function getJakartaDateString() {
  const now = new Date();
  const jakarta = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return jakarta.toISOString().slice(0, 10);
}

export async function POST(request) {
  try {
    const rawText = await request.text();
    if (!rawText) {
      return Response.json({ ok: false, error: 'Empty body' }, { status: 400 });
    }

    let body;
    try {
      body = JSON.parse(rawText);
    } catch {
      return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
    }

    const type = typeof body.type === 'string' && ALLOWED_TYPES.has(body.type) ? body.type : null;
    if (!type) {
      return Response.json({ ok: false, error: 'Unsupported event type' }, { status: 400 });
    }

    const source = sanitizeSlug(body.source, 'direct', 24);
    const device = typeof body.device === 'string' && ALLOWED_DEVICES.has(body.device) ? body.device : 'desktop';
    const visitorId = sanitizeSlug(body.visitorId, 'anon', 24);
    const product = sanitizeSlug(body.product, 'none', 40);
    const dateStr = getJakartaDateString();

    const pathname = `ev/${dateStr}/${type}/${source}/${device}/${visitorId}/${product}.txt`;

    await put(pathname, '1', {
      access: 'private',
      addRandomSuffix: true,
      contentType: 'text/plain'
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error('Track error:', error);
    return Response.json({ ok: false, error: 'Failed to record event' }, { status: 500 });
  }
}
