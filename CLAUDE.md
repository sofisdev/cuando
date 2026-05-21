# Cuándo — Trip Availability Coordinator

## Stack
- React + Vite (frontend, src/)
- Vercel serverless functions (api/)
- Turso SQLite via @libsql/client (lib/db.js)
- React Router DOM v6

## Env vars (set in .env.local or Vercel dashboard)
TURSO_URL=libsql://...
TURSO_TOKEN=...
CRON_SECRET=...

## Key rules
- All session IDs are 8-char UUIDs (crypto.randomUUID().slice(0,8))
- Participant identity lives in localStorage: `participant_{sessionId}` → `{ name, participantId }`
- participantId is null until first save; API returns the real UUID after first POST /api/availability
- Availability statuses in DB: 'available' | 'maybe' | 'unavailable'
- UI uses: 'yes' | 'maybe' | 'no' — db.js translates between them
- Dates stored as ISO strings YYYY-MM-DD
- All API responses: { data } on success, { error } on failure
- DB size checked on session creation; reject if >400MB (507 error → 'storage_full')
- Sessions expire 90 days from creation

## Project structure
src/pages/        → Home.jsx, Session.jsx
src/components/   → Calendar.jsx, NamePrompt.jsx, ResultsView.jsx, UI.jsx, Icons.jsx, utils.js
api/sessions/     → index.js (POST), [id].js (GET)
api/availability/ → index.js (POST)
api/cron/         → cleanup.js (GET, runs daily via Vercel cron)
lib/              → db.js, schema.sql

## Dev setup
npm install
cp .env.example .env.local   # fill in TURSO_URL + TURSO_TOKEN
# Apply schema: paste lib/schema.sql into Turso shell or turso db shell <name>
npm run dev

## Deploy
Push to GitHub → connect to Vercel → set env vars in dashboard → deploy.
The cron job at /api/cron/cleanup runs daily at 02:00 UTC.
