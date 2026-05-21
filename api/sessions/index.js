import { checkDbSize, createSession } from '../../lib/db.js';

const MAX_DB_BYTES = 400 * 1024 * 1024; // 400 MB
const SESSION_TTL_DAYS = 90;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { tripName, from, to, createdBy } = req.body ?? {};

  if (!tripName?.trim() || !from || !to || !createdBy?.trim()) {
    return res.status(400).json({ error: 'tripName, from, to, and createdBy are required' });
  }
  if (from > to) {
    return res.status(400).json({ error: 'from must be before to' });
  }

  try {
    const sizeBytes = await checkDbSize();
    if (sizeBytes > MAX_DB_BYTES) {
      return res.status(507).json({ error: 'storage_full' });
    }

    const id = crypto.randomUUID().slice(0, 8);
    const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 86_400_000)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19);

    const session = await createSession({
      id,
      tripName: tripName.trim(),
      from,
      to,
      createdBy: createdBy.trim(),
      expiresAt,
    });

    res.status(201).json({ data: session });
  } catch (err) {
    console.error('POST /api/sessions', err);
    res.status(500).json({ error: 'internal_error' });
  }
}
