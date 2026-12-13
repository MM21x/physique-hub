import { getStore } from '@netlify/blobs';

const STORE_NAME = 'corner-and-cut-private';
const STATE_KEY = 'hub-state-v1';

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
    const saved = await store.get(STATE_KEY, { type: 'json' });
    if (!saved) {
      return jsonResponse({ exists: false, updatedAt: 0, state: null }, 200);
    }
    return jsonResponse({ exists: true, updatedAt: saved.updatedAt || 0, state: saved.state || null }, 200);
  }

  if (req.method === 'PUT') {
    let payload;
    try {
      payload = await req.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON body' }, 400);
    }

    if (!payload || typeof payload.state !== 'object' || payload.state === null) {
      return jsonResponse({ error: 'Missing state object' }, 400);
    }

    const updatedAt = Number(payload.updatedAt) || Date.now();
    await store.setJSON(STATE_KEY, { updatedAt, state: payload.state });
    return jsonResponse({ ok: true, updatedAt }, 200);
  }

  return jsonResponse({ error: 'Method not allowed' }, 405);
};

export const config = {
  path: '/api/sync'
};
