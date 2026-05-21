import { useState, useMemo } from 'react';
import {
  parseYMD, ymd, monthsBetween, monthGrid, rangeDays,
  dayRot, dayCounts, dayScore, sameDay,
} from './utils.js';
import { StickerYes, StickerMaybe, IconStar, IconClose } from './Icons.jsx';

// ── Legend ────────────────────────────────────────────────────────────
export function Legend({ mode }) {
  if (mode === 'participant') {
    return (
      <div style={{
        display: 'flex', gap: 14, justifyContent: 'center',
        padding: '8px 10px 10px', fontSize: 12, color: 'var(--c-ink-soft)',
      }}>
        {[
          { bg: 'var(--c-bg-card)', label: "can't" },
          { bg: 'var(--c-amber)',   label: 'maybe' },
          { bg: 'var(--c-sage)',    label: 'yes!' },
        ].map(({ bg, label }) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 14, height: 14, background: bg, border: '1.5px solid var(--c-ink)', borderRadius: 4 }} />
            {label}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div style={{
      display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center',
      padding: '6px 10px 8px', fontSize: 11, color: 'var(--c-ink-soft)',
    }}>
      <span>few</span>
      <span style={{ display: 'flex', gap: 2 }}>
        {[0.15, 0.35, 0.55, 0.75, 1].map((a, i) => (
          <span key={i} style={{
            width: 16, height: 12,
            background: `color-mix(in oklab, var(--c-sage) ${Math.round(a * 90 + 10)}%, var(--c-bg-card))`,
            border: '1px solid var(--c-ink)', borderRadius: 3,
          }} />
        ))}
      </span>
      <span>everyone</span>
    </div>
  );
}

// ── CalendarGrid ──────────────────────────────────────────────────────
export function CalendarGrid({ session, mode, myId, onDayTap, focusedDay }) {
  const from = parseYMD(session.from);
  const to   = parseYMD(session.to);
  const months = monthsBetween(from, to);
  const fromKey = session.from, toKey = session.to;
  const myMap = session.responses[myId] || {};
  const maxRespondents = session.participants.length;

  const heatFor = (dk) => {
    const c = dayCounts(session, dk);
    return maxRespondents > 0 ? (c.yes + c.maybe * 0.5) / maxRespondents : 0;
  };

  const bestKeys = useMemo(() => {
    if (mode !== 'results') return new Set();
    const days = rangeDays(from, to);
    const scored = days.map((d) => ({ k: ymd(d), s: dayScore(session, ymd(d)) }));
    scored.sort((a, b) => b.s - a.s);
    const top = scored.filter((x) => x.s > 0).slice(0, 3);
    if (!top.length) return new Set();
    const cutoff = top[top.length - 1].s;
    return new Set(scored.filter((x) => x.s >= cutoff && x.s > 0).map((x) => x.k));
  }, [session, mode]);

  return (
    <div style={{ padding: '0 14px 18px' }}>
      {months.map((m, mi) => (
        <MonthBlock key={mi} month={m} session={session} mode={mode} myMap={myMap}
          onDayTap={onDayTap} focusedDay={focusedDay} heatFor={heatFor}
          fromKey={fromKey} toKey={toKey} bestKeys={bestKeys} />
      ))}
    </div>
  );
}

function MonthBlock({ month, session, mode, myMap, onDayTap, focusedDay, heatFor, fromKey, toKey, bestKeys }) {
  const grid = monthGrid(month);
  const monthIdx = month.getMonth();
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28,
        lineHeight: 1.0, padding: '4px 10px 6px',
      }}>
        {month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toLowerCase()}
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
        gap: 4, padding: '0 4px 6px',
        fontSize: 10, fontWeight: 700, letterSpacing: '0.1em',
        color: 'var(--c-ink-faint)', textTransform: 'uppercase', textAlign: 'center',
      }}>
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => <div key={d}>{d}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, padding: '0 4px' }}>
        {grid.map((d, i) => {
          const dk = ymd(d);
          const inRange = dk >= fromKey && dk <= toKey;
          const inMonth = d.getMonth() === monthIdx;
          if (!inMonth && !inRange) return <div key={i} style={{ aspectRatio: '1 / 1.05' }} />;
          return (
            <DayTile key={i} date={d} dateKey={dk} inRange={inRange} mode={mode}
              myStatus={myMap[dk] || 'no'} myHasResponded={dk in myMap}
              counts={mode === 'results' ? dayCounts(session, dk) : null}
              heat={mode === 'results' ? heatFor(dk) : 0}
              isBest={bestKeys.has(dk)} isFocused={focusedDay === dk}
              onClick={() => inRange && onDayTap(dk)} />
          );
        })}
      </div>
    </div>
  );
}

function DayTile({ date, dateKey, inRange, mode, myStatus, counts, heat, isBest, isFocused, onClick }) {
  const [pressed, setPressed] = useState(false);
  const rot = dayRot(dateKey);
  const day = date.getDate();

  let bg = 'transparent', textColor = 'rgba(42,33,24,0.22)', border = '1.5px dashed rgba(42,33,24,0.12)';
  if (inRange) {
    border = '1.5px solid var(--c-ink)';
    textColor = 'var(--c-ink)';
    if (mode === 'results') {
      const a = Math.max(0, Math.min(1, heat));
      bg = heat === 0 ? 'var(--c-bg-card)' : `color-mix(in oklab, var(--c-sage) ${Math.round(a * 90 + 10)}%, var(--c-bg-card))`;
    } else {
      bg = myStatus === 'yes' ? 'var(--c-sage)' : myStatus === 'maybe' ? 'var(--c-amber)' : 'var(--c-bg-card)';
    }
  }

  const isToday = sameDay(date, new Date());

  return (
    <button
      onClick={() => { if (!inRange) return; onClick(); setPressed(true); setTimeout(() => setPressed(false), 280); }}
      disabled={!inRange}
      className={pressed ? 'press-wobble' : ''}
      style={{
        position: 'relative', aspectRatio: '1 / 1.05', padding: 0,
        background: bg, border, borderRadius: 10, color: textColor,
        cursor: inRange ? 'pointer' : 'default',
        outline: isFocused ? '2.5px solid var(--c-ink)' : 'none',
        outlineOffset: 1,
        transform: `rotate(${inRange ? rot * 0.3 : 0}deg)`,
        transition: 'background 200ms ease',
        overflow: 'visible',
      }}>
      <span style={{
        position: 'absolute', top: 4, left: 6,
        fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, lineHeight: 1,
        color: (mode === 'participant' && myStatus === 'yes') ? '#F6EFD8'
             : (mode === 'participant' && myStatus === 'maybe') ? 'var(--c-ink)'
             : (mode === 'results' && heat > 0.45) ? '#F6EFD8'
             : textColor,
      }}>{day}</span>

      {isToday && inRange && (
        <span style={{
          position: 'absolute', top: 6, right: 6,
          width: 6, height: 6, borderRadius: '50%', background: 'var(--c-rose)',
        }} />
      )}

      {inRange && mode === 'participant' && myStatus === 'yes' && (
        <span style={{ position: 'absolute', bottom: 4, right: 4, '--rot': `${rot}deg` }} className="stamp-in" key={`y-${dateKey}`}>
          <StickerYes size={20} />
        </span>
      )}
      {inRange && mode === 'participant' && myStatus === 'maybe' && (
        <span style={{ position: 'absolute', bottom: 4, right: 4, '--rot': `${rot}deg` }} className="stamp-in" key={`m-${dateKey}`}>
          <StickerMaybe size={20} />
        </span>
      )}

      {inRange && mode === 'results' && counts && <ResultsOverlay counts={counts} heat={heat} />}

      {inRange && mode === 'results' && isBest && (
        <span style={{
          position: 'absolute', top: -8, right: -6,
          width: 22, height: 22, background: 'var(--c-accent)',
          border: '1.5px solid var(--c-ink)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `rotate(${rot * 1.5}deg)`,
          boxShadow: '1px 1px 0 var(--c-ink)', color: 'var(--c-ink)',
        }}>
          <IconStar size={13} fill="currentColor" />
        </span>
      )}
    </button>
  );
}

function ResultsOverlay({ counts, heat }) {
  const { yes, maybe } = counts;
  return (
    <span style={{
      position: 'absolute', bottom: 4, right: 6,
      fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, lineHeight: 1,
      color: heat > 0.45 ? '#F6EFD8' : 'var(--c-ink)',
    }}>
      {yes || ''}
    </span>
  );
}

// ── DayBreakdownSheet ─────────────────────────────────────────────────
export function DayBreakdownSheet({ session, dateKey, onClose }) {
  const date = parseYMD(dateKey);
  const c = dayCounts(session, dateKey);
  const total = c.yes + c.maybe + c.no + c.breakdown.waiting.length;
  const isBest = c.yes >= Math.ceil(total * 0.6);

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(42,33,24,0.4)',
      display: 'flex', alignItems: 'flex-end', zIndex: 50,
    }}>
      <div onClick={(e) => e.stopPropagation()} className="float-in" style={{
        width: '100%', maxWidth: 640, margin: '0 auto',
        background: 'var(--c-bg)',
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        border: '1.8px solid var(--c-ink)', borderBottom: 'none',
        padding: '12px 22px 40px',
        maxHeight: '80vh', overflowY: 'auto',
      }}>
        <div style={{ width: 44, height: 4, borderRadius: 2, background: 'rgba(42,33,24,0.2)', margin: '4px auto 12px' }} />

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
          <div style={{
            width: 56, height: 60, background: 'var(--c-bg-card)',
            border: '1.8px solid var(--c-ink)', borderRadius: 12,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            transform: 'rotate(-3deg)', flexShrink: 0,
          }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--c-ink-soft)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {date.toLocaleDateString('en-US', { month: 'short' })}
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, lineHeight: 1 }}>
              {date.getDate()}
            </span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, lineHeight: 1.05 }}>
              {date.toLocaleDateString('en-US', { weekday: 'long' })}
            </div>
            <div style={{ fontSize: 13, color: 'var(--c-ink-soft)', marginTop: 2 }}>
              {c.yes} can · {c.maybe} maybe · {c.no} can't
            </div>
            {isBest && (
              <div style={{
                marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '3px 9px', borderRadius: 999, background: 'var(--c-accent)',
                border: '1.5px solid var(--c-ink)',
                fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
              }}>
                <IconStar size={12} fill="var(--c-ink)" /> great day for the group
              </div>
            )}
          </div>
          <button onClick={onClose} className="tap44"
            style={{ border: 'none', background: 'transparent', padding: 8, color: 'var(--c-ink-soft)' }}>
            <IconClose size={20} />
          </button>
        </div>

        <DayGroup label="can come" color="var(--c-sage)" people={c.breakdown.yes} />
        <DayGroup label="maybe" color="var(--c-amber)" people={c.breakdown.maybe} />
        <DayGroup label="can't" color="rgba(42,33,24,0.5)" people={c.breakdown.no} dim />
        {c.breakdown.waiting.length > 0 && (
          <DayGroup label="haven't said" color="transparent" people={c.breakdown.waiting} dim ghost />
        )}
      </div>
    </div>
  );
}

function DayGroup({ label, color, people, dim, ghost }) {
  if (!people.length) return null;
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6,
        fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--c-ink-soft)',
      }}>
        <span style={{
          width: 10, height: 10, borderRadius: '50%', background: color,
          border: ghost ? '1.5px dashed var(--c-ink-faint)' : '1.5px solid var(--c-ink)',
          boxSizing: 'border-box',
        }} />
        {label} ({people.length})
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {people.map((p) => (
          <div key={p.id} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '6px 10px 6px 6px', borderRadius: 999,
            background: 'var(--c-bg-card)', border: '1.5px solid var(--c-ink)',
            opacity: dim ? 0.7 : 1, fontSize: 13, fontWeight: 500,
          }}>
            {p.name}
          </div>
        ))}
      </div>
    </div>
  );
}
