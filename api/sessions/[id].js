import { getSession } from '../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query;

  try {
    const data = await getSession(id);
    if (!data) {
      return res.status(404).json({ error: 'not_found' });
    }

    // Check expiry
    if (new Date(data.session.expiresAt) < new Date()) {
      return res.status(410).json({ error: 'expired' });
    }

    // Shape participants to match prototype: [{ id, name }]
    // Mark no `you` flag — that's client-side based on localStorage
    res.status(200).json({ data });
  } catch (err) {
    console.error('GET /api/sessions/:id', err);
    res.status(500).json({ error: 'internal_error' });
  }
}
