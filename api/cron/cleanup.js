import { deleteExpiredSessions } from '../../lib/db.js';

export default async function handler(req, res) {
  // Vercel sends Authorization: Bearer <CRON_SECRET> for cron jobs
  const auth = req.headers.authorization;
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  try {
    const deleted = await deleteExpiredSessions();
    res.status(200).json({ data: { deleted } });
  } catch (err) {
    console.error('GET /api/cron/cleanup', err);
    res.status(500).json({ error: 'internal_error' });
  }
}
