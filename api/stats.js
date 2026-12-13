import { list } from '@vercel/blob';
import { isAuthenticated } from '../lib/auth.js';

const PRODUCT_NAMES = {
  'chrono-biru-rose-gold': 'Chrono Biru Rose Gold',
  'chrono-navy-rose-gold': 'Chrono Navy Rose Gold',
  'chrono-rose-gold-dial-abu': 'Chrono Rose Gold Dial Abu',
  'square-coklat-hitam': 'Square Coklat Hitam',
  'square-coklat': 'Square Coklat',
  'chrono-hijau-rose-gold': 'Chrono Hijau Rose Gold',
  'square-krem-hitam': 'Square Krem Hitam',
  'square-krem': 'Square Krem',
  'square-full-hitam': 'Square Full Hitam',
  'pasangan-biru-hijau': 'Pasangan Biru & Hijau',
  'koleksi-7-warna': 'Koleksi 7 Warna',
  'square-hitam-edisi-gelap': 'Square Hitam Edisi Gelap',
  'square-krem-batu': 'Square Krem di Batu',
  'square-krem-di-batu': 'Square Krem di Batu',
  'square-coklat-batu': 'Square Coklat di Batu',
  'square-coklat-di-batu': 'Square Coklat di Batu'
};

export async function GET(request) {
  if (!isAuthenticated(request)) {
    return Response.json(
      { ok: false, error: 'Akses ditolak. Password diperlukan.' },
      {
        status: 401,
        headers: {
          'Cache-Control': 'no-store, max-age=0'
        }
      }
    );
  }

  try {
    const blobs = [];
    let hasMore = true;
    let cursor;

    while (hasMore) {
      const page = await list({
        prefix: 'ev/',
        limit: 1000,
        cursor
      });
      blobs.push(...page.blobs);
      hasMore = page.hasMore;
      cursor = page.cursor;
    }

    let totalVisits = 0;
    let totalInteractions = 0;
    const uniqueVisitIds = new Set();
    const engagedVisitIds = new Set();
    const clicks = { tiktok: 0, instagram: 0, whatsapp: 0, total: 0 };
    const sources = {};
    const devices = { mobile: 0, tablet: 0, desktop: 0 };
    const productCounts = {};
    const dailyMap = {};
    const recent = [];

    blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));

    for (const blob of blobs) {
      const parts = blob.pathname.split('/');
      if (parts.length < 7 || parts[0] !== 'ev') continue;

      const dateStr = parts[1];
      const type = parts[2];
      const source = parts[3];
      const device = parts[4];
      const visitorId = parts[5];
      const rawProduct = parts[6].replace(/-[A-Za-z0-9]{10,}\.txt$/, '').replace(/\.txt$/, '');

      if (!dailyMap[dateStr]) {
        dailyMap[dateStr] = { date: dateStr, visits: 0, interactions: 0, clicks: 0 };
      }

      if (type === 'visit') {
        totalVisits += 1;
        uniqueVisitIds.add(visitorId);
        sources[source] = (sources[source] || 0) + 1;
        if (device in devices) {
          devices[device] += 1;
        }
        dailyMap[dateStr].visits += 1;
      } else if (type === 'interact') {
        totalInteractions += 1;
        engagedVisitIds.add(visitorId);
        dailyMap[dateStr].interactions += 1;
      } else if (type === 'product_view') {
        totalInteractions += 1;
        engagedVisitIds.add(visitorId);
        dailyMap[dateStr].interactions += 1;
        if (rawProduct && rawProduct !== 'none') {
          productCounts[rawProduct] = (productCounts[rawProduct] || 0) + 1;
        }
      } else if (type === 'click_tiktok' || type === 'click_instagram' || type === 'click_whatsapp') {
        clicks.total += 1;
        engagedVisitIds.add(visitorId);
        dailyMap[dateStr].clicks += 1;
        if (type === 'click_tiktok') clicks.tiktok += 1;
        if (type === 'click_instagram') clicks.instagram += 1;
        if (type === 'click_whatsapp') clicks.whatsapp += 1;
        if (rawProduct && rawProduct !== 'none') {
          productCounts[rawProduct] = (productCounts[rawProduct] || 0) + 1;
        }
      }

      if (recent.length < 20) {
        recent.push({
          time: blob.uploadedAt,
          type,
          source,
          device,
          product: rawProduct !== 'none' ? (PRODUCT_NAMES[rawProduct] || rawProduct) : '—'
        });
      }
    }

    const uniqueVisitors = uniqueVisitIds.size;
    const engagedVisitors = engagedVisitIds.size;
    const interactionRate = uniqueVisitors > 0
      ? Math.round((engagedVisitors / uniqueVisitors) * 1000) / 10
      : 0;

    const topProducts = Object.entries(productCounts)
      .map(([id, count]) => ({
        id,
        name: PRODUCT_NAMES[id] || id,
        count
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const daily = Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date));

    const bioClicks = (sources.ig_bio || 0) + (sources.instagram || 0);

    return Response.json(
      {
        ok: true,
        updatedAt: new Date().toISOString(),
        totalVisits,
        uniqueVisitors,
        totalInteractions,
        engagedVisitors,
        interactionRate,
        clicks,
        bioClicks,
        sources,
        devices,
        topProducts,
        daily,
        recent
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0'
        }
      }
    );
  } catch (error) {
    console.error('Stats error:', error);
    return Response.json({ ok: false, error: 'Failed to load analytics' }, { status: 500 });
  }
}
