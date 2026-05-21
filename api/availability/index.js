import { upsertParticipant, upsertAvailability, getSession } from '../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { sessionId, participantId, name, dates } = req.body ?? {};

  if (!sessionId || !name?.trim() || !dates || typeof dates !== 'object') {
    return res.status(400).json({ error: 'sessionId, name, and dates are required' });
  }

  try {
    const session = await getSession(sessionId);
    if (!session) {
      return res.status(404).json({ error: 'session_not_found' });
    }
    if (new Date(session.session.expiresAt) < new Date()) {
      return res.status(410).json({ error: 'expired' });
    }

    const pid = await upsertParticipant({
      sessionId,
      participantId: participantId || null,
      name: name.trim(),
    });

    await upsertAvailability({ participantId: pid, sessionId, dates });

    res.status(200).json({ data: { participantId: pid, sessionId } });
  } catch (err) {
    console.error('POST /api/availability', err);
    res.status(500).json({ error: 'internal_error' });
  }
}
