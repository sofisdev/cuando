import { useState, useMemo } from 'react';
import { parseYMD, ymd, dateMed, dateLong, dowShort, rangeDays, dayScore, dayCounts, respondedCount } from './utils.js';
import { CalendarGrid, Legend, DayBreakdownSheet } from './Calendar.jsx';
import { Avatar, IconStar, IconCopy, IconCalendar } from './Icons.jsx';
import { Chip } from './Icons.jsx';
import { BigCta } from './UI.jsx';
import { IconCheck } from './Icons.jsx';

export default function ResultsView({ session, myId, onBack }) {
  const [focused, setFocused] = useState(null);

  const responded = respondedCount(session);
  const total = session.participants.length;
  const fillPct = total > 0 ? Math.round((responded / total) * 100) : 0;
  const dateRange = `${dateMed(parseYMD(session.from))} – ${dateMed(parseYMD(session.to))}`;

  const bestList = useMemo(() => {
    const days = rangeDays(parseYMD(session.from), parseYMD(session.to));
    return days
      .map((d) => ({ k: ymd(d), date: d, ...dayCounts(session, ymd(d)), score: dayScore(session, ymd(d)) }))
      .filter((d) => d.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [session]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', maxWidth: 640, margin: '0 auto' }}>
      {/* header */}
      <div style={{ padding: '20px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, lineHeight: 1.05 }}>
            {session.tripName}
          </div>
          <div style={{ fontSize: 13, color: 'var(--c-ink-soft)', marginTop: 2 }}>
            {dateRange} · group view
          </div>
        </div>
        {onBack && (
          <button onClick={onBack}
            style={{
              border: '1.5px solid var(--c-ink)', background: 'var(--c-bg-card)',
              borderRadius: 12, padding: '8px 12px',
              fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5,
              color: 'var(--c-ink)',
            }}>
            <IconCalendar size={14} /> my answers
          </button>
        )}
      </div>

      <div style={{ padding: '12px 22px 0' }}>
        <ResponseProgress responded={responded} total={total} fillPct={fillPct} session={session} />
      </div>

      {responded === 0 ? (
        <EmptyResultsHero onBack={onBack} />
      ) : (
        <>
          <Legend mode="results" />
          <CalendarGrid session={session} mode="results" myId={myId}
            onDayTap={(dk) => setFocused(dk)} focusedDay={focused} />

          {bestList.length > 0 && (
            <div style={{ padding: '14px 22px 4px' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700,
                marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <IconStar size={20} fill="var(--c-accent)" /> best days
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {bestList.map((d, i) => (
                  <button key={d.k} onClick={() => setFocused(d.k)}
                    style={{
                      textAlign: 'left', padding: '12px 14px', borderRadius: 14,
                      background: i === 0 ? 'rgba(232,181,71,0.22)' : 'var(--c-bg-card)',
                      border: '1.5px solid var(--c-ink)',
                      display: 'flex', alignItems: 'center', gap: 12,
                    }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: 10,
                      background: 'var(--c-bg)', border: '1.5px solid var(--c-ink)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, lineHeight: 1 }}>
                        {d.date.getDate()}
                      </span>
                      <span style={{ fontSize: 8, color: 'var(--c-ink-faint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {dowShort(d.date)}
                      </span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>
                        {dateLong(d.date)}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--c-ink-soft)', marginTop: 2 }}>
                        {d.yes} can · {d.maybe} maybe · {d.no} can't
                      </div>
                    </div>
                    {i === 0 && (
                      <div style={{
                        padding: '4px 8px', borderRadius: 999,
                        background: 'var(--c-accent)', border: '1.5px solid var(--c-ink)',
                        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
                      }}>top!</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* participants */}
      <div style={{ padding: '20px 22px 40px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
          who's chimed in
        </div>
        <ParticipantsList session={session} myId={myId} />
      </div>

      {focused && (
        <DayBreakdownSheet session={session} dateKey={focused} onClose={() => setFocused(null)} />
      )}
    </div>
  );
}

function ResponseProgress({ responded, total, fillPct, session }) {
  return (
    <div style={{
      background: 'var(--c-bg-card)', border: '1.5px solid var(--c-ink)',
      borderRadius: 16, padding: '12px 14px', marginBottom: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>
          {responded === total ? "everyone's in! 🎉" :
           responded === 0   ? "waiting on everyone" :
           `${responded} of ${total} responded`}
        </div>
        <div style={{ display: 'flex' }}>
          {session.participants.slice(0, 5).map((p, i) => (
            <span key={p.id} style={{ marginLeft: i ? -8 : 0 }}>
              <Avatar name={p.name} you={p.id === 'p_you'} size={24} />
            </span>
          ))}
        </div>
      </div>
      <div style={{
        height: 10, borderRadius: 999, background: 'var(--c-bg)',
        border: '1.5px solid var(--c-ink)', overflow: 'hidden',
      }}>
        <div style={{
          width: `${fillPct}%`, height: '100%',
          background: responded === total ? 'var(--c-sage)' : 'var(--c-accent)',
          transition: 'width 600ms cubic-bezier(.2,.8,.2,1)',
        }} />
      </div>
    </div>
  );
}

function EmptyResultsHero({ onBack }) {
  return (
    <div style={{ padding: '48px 28px', textAlign: 'center' }}>
      <div style={{ fontSize: 64, lineHeight: 1, marginBottom: 8 }}>🌵</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
        crickets so far
      </div>
      <div style={{ fontSize: 14, color: 'var(--c-ink-soft)', marginBottom: 22, maxWidth: 280, margin: '0 auto 22px' }}>
        send the link again — or kick things off by marking your own dates first.
      </div>
      {onBack && (
        <BigCta onClick={onBack}>Mark my dates</BigCta>
      )}
    </div>
  );
}

function ParticipantsList({ session, myId }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {session.participants.map((p) => {
        const map = session.responses[p.id] || {};
        const yes = Object.values(map).filter((v) => v === 'yes').length;
        const maybe = Object.values(map).filter((v) => v === 'maybe').length;
        const hasAnswered = Object.keys(map).length > 0;
        const isYou = p.id === myId;
        return (
          <div key={p.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 12,
            background: hasAnswered ? 'transparent' : 'rgba(42,33,24,0.04)',
            border: '1.5px solid ' + (hasAnswered ? 'transparent' : 'rgba(42,33,24,0.15)'),
          }}>
            <Avatar name={p.name} you={isYou} size={32} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 700, lineHeight: 1.1 }}>
                {p.name}{isYou ? ' (you)' : ''}
              </div>
              <div style={{ fontSize: 12, color: 'var(--c-ink-soft)' }}>
                {hasAnswered ? `${yes} days · ${maybe} maybe` : <em>waiting…</em>}
              </div>
            </div>
            {hasAnswered
              ? <Chip bg="var(--c-bg-card)"><IconCheck size={12} /> in</Chip>
              : <Chip color="var(--c-ink-faint)">pending</Chip>}
          </div>
        );
      })}
    </div>
  );
}
