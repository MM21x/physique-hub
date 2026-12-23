import { getStore } from '@netlify/blobs';

const STORE_NAME = 'corner-and-cut-private';
const GARMIN_KEY = 'garmin-data-v1';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export default async (req) => {
  const configuredPin = (
    (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get('SYNC_PIN') : '') ||
    process.env.SYNC_PIN ||
    ''
  ).trim();
  if (!configuredPin) {
    return jsonResponse(
      { error: 'SYNC_PIN is not configured in Netlify Environment Variables yet.' },
      503
    );
  }

  const providedPin = (req.headers.get('x-sync-pin') || '').trim();
  if (!providedPin || providedPin !== configuredPin) {
    return jsonResponse({ error: 'Invalid sync PIN' }, 401);
  }

  const store = getStore(STORE_NAME);

  if (req.method === 'GET') {
    const saved = await store.get(GARMIN_KEY, { type: 'json' });
    if (!saved) {
      return jsonResponse({ exists: false, syncedAt: 0, days: {} }, 200);
    }
    return jsonResponse(
      {
        exists: true,
        syncedAt: saved.syncedAt || 0,
        days: saved.days && typeof saved.days === 'object' ? saved.days : {}
      },
      200
    );
  }

  if (req.method === 'PUT') {
    let payload;
    try {
      payload = await req.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON body' }, 400);
    }

    if (!payload || typeof payload.days !== 'object' || payload.days === null) {
      return jsonResponse({ error: 'Missing days object' }, 400);
    }

    const existing = (await store.get(GARMIN_KEY, { type: 'json' })) || { days: {} };
    const mergedDays = { ...(existing.days || {}) };

    for (const [dateKey, entry] of Object.entries(payload.days)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !entry || typeof entry !== 'object') {
        continue;
      }
      const prev = mergedDays[dateKey] || {};
      const next = { ...prev };
      for (const [k, v] of Object.entries(entry)) {
        if (v !== null && v !== undefined) {
          next[k] = v;
        }
      }
      mergedDays[dateKey] = next;
    }

    // Keep latest 180 days to keep blob compact
    const sortedDates = Object.keys(mergedDays).sort().slice(-180);
    const trimmedDays = {};
    for (const d of sortedDates) {
      trimmedDays[d] = mergedDays[d];
    }

    const syncedAt = Number(payload.syncedAt) || Date.now();
    await store.setJSON(GARMIN_KEY, { syncedAt, days: trimmedDays });
    return jsonResponse({ ok: true, syncedAt, count: sortedDates.length }, 200);
  }

  return jsonResponse({ error: 'Method not allowed' }, 405);
};

export const config = {
  path: '/api/garmin'
};
