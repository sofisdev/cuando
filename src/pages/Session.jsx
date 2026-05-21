import { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { ymd, parseYMD, dateMed, rangeDays, linkFor } from '../components/utils.js';
import { CalendarGrid, Legend } from '../components/Calendar.jsx';
import NamePrompt from '../components/NamePrompt.jsx';
import ResultsView from '../components/ResultsView.jsx';
import { BigCta, PageNav, StickyBar, ConfettiBurst } from '../components/UI.jsx';
import {
  IconResults, IconCheck, IconCopy, IconArrowRight, IconEdit,
  IconWhatsApp, IconShare, IconPlane, Avatar,
} from '../components/Icons.jsx';

const STORAGE_KEY = (id) => `participant_${id}`;

// ── Share screen shown right after creation ────────────────────────────
function ShareScreen({ session, onContinue }) {
  const link = linkFor(session.tripName, session.id);
  const [copied, setCopied] = useState(false);
  const [bursting, setBursting] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBursting(false), 900);
    return () => clearTimeout(t);
  }, []);

  const copy = () => {
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const dateRange = `${dateMed(parseYMD(session.from))} – ${dateMed(parseYMD(session.to))}`;

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '24px 20px',
      background: `radial-gradient(800px 500px at 50% 20%, rgba(232,181,71,.12), transparent 60%), var(--c-bg)`,
    }}>
      <div style={{ width: '100%', maxWidth: 440, position: 'relative' }}>
        <ConfettiBurst trigger={bursting} />

        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 42, lineHeight: 1.0, marginBottom: 6 }}>
          your trip is<br />on the table.
        </div>
        <div style={{ fontSize: 15, color: 'var(--c-ink-soft)', marginBottom: 26 }}>
          Share this link — anyone with it can mark when they're free.
        </div>

        {/* trip card */}
        <div style={{
          background: 'var(--c-bg-card)', border: '1.5px solid var(--c-ink)',
          borderRadius: 16, padding: '14px 16px', marginBottom: 18,
          display: 'flex', alignItems: 'center', gap: 12, transform: 'rotate(-0.5deg)',
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12, background: 'var(--c-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1.5px solid var(--c-ink)', transform: 'rotate(3deg)', flexShrink: 0,
          }}>
            <IconPlane size={24} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, lineHeight: 1.1,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{session.tripName}</div>
            <div style={{ fontSize: 13, color: 'var(--c-ink-soft)' }}>{dateRange}</div>
          </div>
        </div>

        {/* link row */}
        <div className={copied ? 'flash-gold' : ''} style={{
          background: 'var(--c-bg-card)', border: '1.8px solid var(--c-ink)',
          borderRadius: 18, padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14,
          boxShadow: '3px 4px 0 var(--c-ink)',
        }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--c-ink-faint)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>
              your link
            </div>
            <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {link.replace('https://', '')}
            </div>
          </div>
          <button onClick={copy} className="tap44"
            style={{
              border: '1.5px solid var(--c-ink)', background: copied ? 'var(--c-sage)' : 'var(--c-bg)',
              color: copied ? '#FBF7EA' : 'var(--c-ink)', borderRadius: 12, padding: '8px 12px',
              display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600,
              transition: 'background 200ms ease, color 200ms ease',
            }}>
            {copied ? <><IconCheck size={16} /> copied</> : <><IconCopy size={16} /> copy</>}
          </button>
        </div>

        {/* share buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
          <button className="tap44" onClick={copy}
            style={{
              padding: '12px', borderRadius: 14, border: '1.5px solid var(--c-ink)',
              background: '#25D366', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              fontSize: 14, fontWeight: 600,
            }}>
            <IconWhatsApp /> WhatsApp
          </button>
          <button className="tap44" onClick={copy}
            style={{
              padding: '12px', borderRadius: 14, border: '1.5px solid var(--c-ink)',
              background: 'var(--c-bg-card)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              fontSize: 14, fontWeight: 600,
            }}>
            <IconShare /> Share
          </button>
        </div>

        <div style={{
          padding: '14px 16px', borderRadius: 14,
          background: 'rgba(232,181,71,0.18)', border: '1.5px dashed var(--c-ink)',
          fontSize: 13, lineHeight: 1.5, marginBottom: 22,
        }}>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>tip ↘</strong>{' '}
          bookmark this page to see everyone's answers as they come in.
        </div>

        <BigCta onClick={onContinue}>
          Mark my availability <IconArrowRight />
        </BigCta>
      </div>
    </div>
  );
}

// ── Calendar / marking view ────────────────────────────────────────────
function CalendarView({ session, setSession, myId, myName, setMyName, onViewResults }) {
  const myMap = session.responses[myId] || {};
  const [draft, setDraft] = useState(() => ({ ...myMap }));
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(myName);
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const hasResponded = Object.keys(myMap).length > 0;

  const cycle = (dk) => {
    const cur = draft[dk] || 'no';
    const next = cur === 'no' ? 'yes' : cur === 'yes' ? 'maybe' : 'no';
    setDraft((d) => ({ ...d, [dk]: next }));
  };

  const totalDays = rangeDays(parseYMD(session.from), parseYMD(session.to)).length;
  const markedYes = Object.values(draft).filter((v) => v === 'yes').length;
  const markedMaybe = Object.values(draft).filter((v) => v === 'maybe').length;

  const liveSession = { ...session, responses: { ...session.responses, [myId]: draft } };

  const save = useCallback(async () => {
    setSaving(true);
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY(session.id)) || '{}');
      const res = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          participantId: stored.participantId || null,
          name: myName,
          dates: draft,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);

      // Persist participantId
      localStorage.setItem(STORAGE_KEY(session.id), JSON.stringify({
        name: myName, participantId: json.data.participantId,
      }));

      // Update session responses
      const cleaned = {};
      for (const k in draft) if (draft[k] !== 'no') cleaned[k] = draft[k];
      setSession((s) => ({
        ...s,
        responses: { ...s.responses, [myId]: cleaned },
        participants: s.participants.some((p) => p.id === myId)
          ? s.participants.map((p) => p.id === myId ? { ...p, name: myName } : p)
          : [...s.participants, { id: myId, name: myName }],
      }));

      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 1600);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }, [draft, myName, myId, session.id, setSession]);

  const dateRange = `${dateMed(parseYMD(session.from))} – ${dateMed(parseYMD(session.to))}`;

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <PageNav
        title=""
        right={
          <button onClick={onViewResults}
            style={{
              border: '1.5px solid var(--c-ink)', background: 'var(--c-bg-card)',
              borderRadius: 12, padding: '8px 12px',
              fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5,
              color: 'var(--c-ink)',
            }}>
            <IconResults size={14} /> results
          </button>
        }
      />

      <div className="scroll-pane" style={{ flex: 1, paddingBottom: 160 }}>
        <div style={{ padding: '0 22px 6px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, lineHeight: 1.05 }}>
            {session.tripName}
          </div>
          <div style={{ fontSize: 13, color: 'var(--c-ink-soft)', marginTop: 4 }}>
            {dateRange} · {totalDays} days
          </div>
        </div>

        {/* identity row */}
        <div style={{
          margin: '14px 18px 2px', padding: '10px 14px',
          background: 'var(--c-bg-card)', borderRadius: 14, border: '1.5px solid var(--c-ink)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Avatar name={myName} you size={32} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--c-ink-faint)', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
              you're marking as
            </div>
            {editingName ? (
              <input autoFocus value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                onBlur={() => { setMyName(nameDraft.trim() || myName); setEditingName(false); }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { setMyName(nameDraft.trim() || myName); setEditingName(false); }
                }}
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22,
                  color: 'var(--c-ink)', width: '100%', padding: 0,
                }} />
            ) : (
              <div onClick={() => { setNameDraft(myName); setEditingName(true); }} style={{
                fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, lineHeight: 1, cursor: 'text',
              }}>{myName}</div>
            )}
          </div>
          <button onClick={() => { setNameDraft(myName); setEditingName(true); }} className="tap44"
            style={{ border: 'none', background: 'transparent', padding: 8, borderRadius: 8, color: 'var(--c-ink-soft)' }}>
            <IconEdit />
          </button>
        </div>

        <div style={{ padding: '14px 22px 4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--c-ink-soft)' }}>
          tap a day to cycle ↻
        </div>

        <Legend mode="participant" />
        <CalendarGrid session={liveSession} mode="participant" myId={myId} onDayTap={cycle} />

        {hasResponded && (
          <div style={{
            margin: '8px 22px 0', padding: '12px 14px',
            background: 'rgba(107,142,90,0.18)', border: '1.5px dashed var(--c-sage)',
            borderRadius: 14, fontSize: 13, lineHeight: 1.5,
          }}>
            <strong>last saved:</strong> just now ✓ — your friends can see your answers
          </div>
        )}
      </div>

      <StickyBar>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ flex: 1, fontSize: 12, color: 'var(--c-ink-soft)' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--c-ink)', fontWeight: 700 }}>
              {markedYes}
            </span>{' '}yes
            {markedMaybe > 0 && (
              <>, <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--c-ink)', fontWeight: 700 }}>
                {markedMaybe}
              </span> maybe</>
            )}
          </div>
          <button onClick={onViewResults}
            style={{
              border: '1.5px solid var(--c-ink)', background: 'transparent',
              borderRadius: 999, padding: '6px 12px',
              fontSize: 12, fontWeight: 600, color: 'var(--c-ink)',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
            see results <IconArrowRight size={14} />
          </button>
        </div>
        <BigCta onClick={save} disabled={saving}>
          {savedFlash ? <><IconCheck /> saved!</> : saving ? 'saving…' : hasResponded ? 'Update my availability' : 'Save my availability'}
        </BigCta>
      </StickyBar>
    </div>
  );
}

// ── Main Session page ──────────────────────────────────────────────────
export default function Session() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isNew = searchParams.get('new') === '1';

  const [view, setView] = useState(isNew ? 'share' : 'loading');
  const [session, setSession] = useState(null);
  const [error, setError] = useState(null);
  const [myId] = useState(() => `local_${id}`);
  const [myName, setMyName] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY(id));
    return stored ? JSON.parse(stored).name : '';
  });

  // Load session
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/sessions/${id}`);
        const json = await res.json();
        if (res.status === 404) { setError('not_found'); return; }
        if (res.status === 410) { setError('expired'); return; }
        if (!res.ok) { setError('unknown'); return; }

        const { session: s, participants, responses } = json.data;
        // Merge into UI format
        setSession({ ...s, participants, responses });

        // Decide initial view
        if (isNew) { setView('share'); return; }
        const stored = localStorage.getItem(STORAGE_KEY(id));
        if (!stored) { setView('name'); } else { setView('calendar'); }
      } catch {
        setError('network');
      }
    }
    load();
  }, [id]);

  const handleNameSubmit = (name) => {
    setMyName(name);
    localStorage.setItem(STORAGE_KEY(id), JSON.stringify({ name, participantId: null }));
    setView('calendar');
  };

  if (error === 'expired') {
    return (
      <ErrorPage emoji="🪦" heading="this link has expired"
        body="Cuándo links auto-expire after 90 days. Ask whoever sent it to make a new one — it takes 10 seconds."
        cta="Start a new trip" onCta={() => navigate('/')} />
    );
  }
  if (error === 'not_found') {
    return (
      <ErrorPage emoji="🔍" heading="trip not found"
        body="This link doesn't match any trip. It may have been deleted or the URL is wrong."
        cta="Start a new trip" onCta={() => navigate('/')} />
    );
  }
  if (error) {
    return (
      <ErrorPage emoji="📡" heading="can't reach the server"
        body="Check your connection and try refreshing."
        cta="Try again" onCta={() => window.location.reload()} />
    );
  }

  if (view === 'loading' || !session) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--c-bg)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--c-ink-soft)' }}>loading…</div>
      </div>
    );
  }

  if (view === 'share') {
    return <ShareScreen session={session} onContinue={() => setView('calendar')} />;
  }

  if (view === 'name') {
    return <NamePrompt session={session} onSubmit={handleNameSubmit} />;
  }

  if (view === 'results') {
    return (
      <ResultsView
        session={session}
        myId={myId}
        onBack={() => setView('calendar')}
      />
    );
  }

  return (
    <CalendarView
      session={session}
      setSession={setSession}
      myId={myId}
      myName={myName}
      setMyName={setMyName}
      onViewResults={() => setView('results')}
    />
  );
}

function ErrorPage({ emoji, heading, body, cta, onCta }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', textAlign: 'center', padding: '24px 28px',
      background: 'var(--c-bg)',
    }}>
      <div style={{ fontSize: 84, lineHeight: 1, marginBottom: 16 }}>{emoji}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 700, lineHeight: 1, marginBottom: 12 }}>
        {heading}
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--c-ink-soft)', marginBottom: 28, maxWidth: 300 }}>
        {body}
      </div>
      <div style={{ width: '100%', maxWidth: 280 }}>
        <BigCta onClick={onCta}>{cta}</BigCta>
      </div>
    </div>
  );
}
