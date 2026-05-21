import { useState } from 'react';
import { dateMed, parseYMD } from './utils.js';
import { InkInput, BigCta } from './UI.jsx';

export default function NamePrompt({ session, onSubmit, loading }) {
  const [name, setName] = useState('');
  const dateRange = `${dateMed(parseYMD(session.from))} – ${dateMed(parseYMD(session.to))}`;
  const othersCount = session.participants.length;

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '24px 20px',
      background: `radial-gradient(800px 600px at 50% 30%, rgba(232,181,71,.12), transparent 60%), var(--c-bg)`,
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <span style={{
            display: 'inline-flex', width: 36, height: 36, borderRadius: 12,
            background: 'var(--c-ink)', color: 'var(--c-accent)',
            alignItems: 'center', justifyContent: 'center', transform: 'rotate(-6deg)',
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, lineHeight: 1 }}>c</span>
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26 }}>cuándo</span>
        </div>

        <div style={{ fontSize: 13, color: 'var(--c-ink-faint)', letterSpacing: '0.04em', marginBottom: 6 }}>
          {session.createdBy} invited you to
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 36, lineHeight: 1.0, marginBottom: 4,
        }}>
          {session.tripName}
        </div>
        <div style={{ fontSize: 14, color: 'var(--c-ink-soft)', marginBottom: 28 }}>
          {dateRange}
          {othersCount > 0 && ` · ${othersCount} other${othersCount === 1 ? '' : 's'} so far`}
        </div>

        <div style={{
          background: 'var(--c-bg-card)', border: '1.8px solid var(--c-ink)',
          borderRadius: 22, padding: '24px 22px 22px', boxShadow: '3px 4px 0 var(--c-ink)',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
            what should we call you?
          </div>
          <div style={{ fontSize: 13, color: 'var(--c-ink-faint)', marginBottom: 18 }}>
            just so the group knows who's who
          </div>
          <InkInput value={name} onChange={setName} placeholder="your name or nickname"
            autoFocus onEnter={() => name.trim() && onSubmit(name.trim())} large />
          <div style={{ marginTop: 22 }}>
            <BigCta onClick={() => name.trim() && onSubmit(name.trim())}
              disabled={!name.trim() || loading}>
              {name.trim() ? `Hi, ${name.trim()} ✋` : 'Continue'}
            </BigCta>
          </div>
        </div>

        <div style={{ marginTop: 18, fontSize: 12, color: 'var(--c-ink-faint)', textAlign: 'center' }}>
          no account · no password · link expires in 90 days
        </div>
      </div>
    </div>
  );
}
