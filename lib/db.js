import { createClient } from '@libsql/client';

let _db;
function getDb() {
  if (!_db) {
    _db = createClient({
      url: process.env.TURSO_URL,
      authToken: process.env.TURSO_TOKEN,
    });
  }
  return _db;
}

export async function checkDbSize() {
  const db = getDb();
  const { rows } = await db.execute(`PRAGMA page_count`);
  const { rows: ps } = await db.execute(`PRAGMA page_size`);
  return Number(rows[0][0]) * Number(ps[0][0]);
}

export async function createSession({ id, tripName, from, to, createdBy, expiresAt }) {
  const db = getDb();
  await db.execute({
    sql: `INSERT INTO sessions (id, trip_name, from_date, to_date, created_by, expires_at)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [id, tripName, from, to, createdBy, expiresAt],
  });
  return { id, tripName, from, to, createdBy, expiresAt };
}

export async function getSession(id) {
  const db = getDb();
  const { rows: sRows } = await db.execute({
    sql: `SELECT id, trip_name, from_date, to_date, created_by, created_at, expires_at
          FROM sessions WHERE id = ?`,
    args: [id],
  });
  if (!sRows.length) return null;
  const s = sRows[0];
  const session = {
    id: s[0], tripName: s[1], from: s[2], to: s[3],
    createdBy: s[4], createdAt: s[5], expiresAt: s[6],
  };

  const { rows: pRows } = await db.execute({
    sql: `SELECT id, name FROM participants WHERE session_id = ? ORDER BY created_at ASC`,
    args: [id],
  });
  const participants = pRows.map((r) => ({ id: r[0], name: r[1] }));

  const { rows: aRows } = await db.execute({
    sql: `SELECT participant_id, date, status FROM availability WHERE session_id = ?`,
    args: [id],
  });

  // Build responses map: participantId -> { date: status }
  const responses = {};
  for (const p of participants) responses[p.id] = {};
  for (const row of aRows) {
    const [pid, date, status] = [row[0], row[1], row[2]];
    if (!responses[pid]) responses[pid] = {};
    // Map DB status to prototype values
    const mapped = status === 'available' ? 'yes' : status === 'maybe' ? 'maybe' : 'no';
    if (mapped !== 'no') responses[pid][date] = mapped;
  }

  return { session, participants, responses };
}

export async function upsertParticipant({ sessionId, participantId, name }) {
  const db = getDb();
  if (participantId) {
    // Update name if changed
    await db.execute({
      sql: `UPDATE participants SET name = ? WHERE id = ? AND session_id = ?`,
      args: [name, participantId, sessionId],
    });
    return participantId;
  }
  // Create new participant
  const newId = crypto.randomUUID();
  await db.execute({
    sql: `INSERT INTO participants (id, session_id, name) VALUES (?, ?, ?)`,
    args: [newId, sessionId, name],
  });
  return newId;
}

export async function upsertAvailability({ participantId, sessionId, dates }) {
  const db = getDb();
  // dates: { [YYYY-MM-DD]: 'yes' | 'maybe' | 'no' }
  const statusMap = { yes: 'available', maybe: 'maybe', no: 'unavailable' };

  // Delete then re-insert for this participant (simpler than per-row upsert)
  await db.execute({
    sql: `DELETE FROM availability WHERE participant_id = ? AND session_id = ?`,
    args: [participantId, sessionId],
  });

  const entries = Object.entries(dates).filter(([, v]) => v && v !== 'no');
  if (entries.length) {
    const placeholders = entries.map(() => '(?, ?, ?, ?)').join(', ');
    const args = entries.flatMap(([date, status]) => [
      participantId, sessionId, date, statusMap[status] || 'unavailable',
    ]);
    await db.execute({
      sql: `INSERT INTO availability (participant_id, session_id, date, status) VALUES ${placeholders}`,
      args,
    });
  }
}

export async function deleteExpiredSessions() {
  const db = getDb();
  const { rowsAffected } = await db.execute(
    `DELETE FROM sessions WHERE expires_at < datetime('now')`
  );
  return rowsAffected;
}
