function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  return { url: url.replace(/\/+$/, ''), token };
}

function sanitizeSyncCode(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 48);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const { url, token } = getRedisConfig();
  if (!url || !token) {
    res.status(200).json({
      configured: false,
      message: 'Cloud Storage (Upstash Redis) not connected yet on Vercel.'
    });
    return;
  }

  try {
    if (req.method === 'GET') {
      const code = sanitizeSyncCode(req.query?.code);
      if (code.length < 4) {
        res.status(400).json({ configured: true, error: 'Sync code must be at least 4 characters.' });
        return;
      }
      const key = `langtrack:sync:${code}`;
      const r = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!r.ok) {
        res.status(502).json({ configured: true, error: 'Failed to read cloud state' });
        return;
      }
      const json = await r.json();
      if (!json.result) {
        res.status(200).json({ configured: true, found: false, data: null });
        return;
      }
      const parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
      res.status(200).json({ configured: true, found: true, data: parsed });
      return;
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const code = sanitizeSyncCode(body.code);
      if (code.length < 4 || !body.state) {
        res.status(400).json({ configured: true, error: 'Invalid sync payload' });
        return;
      }
      const key = `langtrack:sync:${code}`;
      const payload = JSON.stringify({
        state: body.state,
        updatedAt: body.updatedAt || Date.now()
      });

      const r = await fetch(`${url}/set/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!r.ok) {
        res.status(502).json({ configured: true, error: 'Failed to write cloud state' });
        return;
      }

      res.status(200).json({ configured: true, saved: true, updatedAt: body.updatedAt || Date.now() });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch {
    res.status(500).json({ configured: true, error: 'Sync server error' });
  }
}
