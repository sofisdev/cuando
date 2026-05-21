import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ymd } from '../components/utils.js';
import { InkInput, BigCta, ConfettiBurst } from '../components/UI.jsx';
import { IconArrowRight, IconPlane } from '../components/Icons.jsx';

export default function Home() {
  const navigate = useNavigate();
  const [tripName, setTripName] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [yourName, setYourName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const today = ymd(new Date());
  const canSubmit = tripName.trim() && fromDate && toDate && fromDate <= toDate && yourName.trim();

  const submit = async () => {
    if (!canSubmit) {
      setError(
        !tripName.trim() ? 'trip needs a name' :
        !yourName.trim() ? 'we need your name too' :
        fromDate > toDate ? 'the dates are backwards' :
        'pick a start and end date'
      );
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tripName: tripName.trim(), from: fromDate, to: toDate, createdBy: yourName.trim() }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.error === 'storage_full') navigate('/error-storage');
        else setError(json.error || 'something went wrong');
        return;
      }
      const { id } = json.data;
      // Store creator identity
      localStorage.setItem(`participant_${id}`, JSON.stringify({ name: yourName.trim(), participantId: null }));
      navigate(`/s/${id}?new=1`);
    } catch {
      setError('could not reach server — check your connection');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '24px 20px',
      background: `radial-gradient(1200px 700px at 50% 20%, rgba(232,181,71,.10), transparent 60%),
                   radial-gradient(800px 500px at 80% 90%, rgba(139,74,43,.08), transparent 60%),
                   var(--c-bg)`,
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <span style={{
            display: 'inline-flex', width: 40, height: 40, borderRadius: 12,
            background: 'var(--c-ink)', color: 'var(--c-accent)',
            alignItems: 'center', justifyContent: 'center', transform: 'rotate(-6deg)',
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, lineHeight: 1 }}>c</span>
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28 }}>cuándo</span>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 52, lineHeight: 0.95, margin: '0 0 14px', letterSpacing: '-0.01em',
        }}>
          when can we<br/>
          <span className="drawn-underline">actually</span> go?
        </h1>
        <p style={{
          margin: '0 0 32px', fontSize: 15, lineHeight: 1.55, color: 'var(--c-ink-soft)', maxWidth: 340,
        }}>
          The dead-simple way to find a weekend that works for everyone.
          No accounts — just a link you drop in the group chat.
        </p>

        {/* form card */}
        <div style={{
          background: 'var(--c-bg-card)', border: '1.8px solid var(--c-ink)',
          borderRadius: 22, padding: '22px 22px 24px', boxShadow: '3px 4px 0 var(--c-ink)',
          marginBottom: 16,
        }}>
          <label style={{
            display: 'block', fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 18, color: 'var(--c-ink-soft)', marginBottom: 2,
          }}>what's the trip?</label>
          <InkInput value={tripName}
            onChange={(v) => { setTripName(v); setError(''); }}
            placeholder="Mendoza Wine Weekend" large autoFocus onEnter={submit} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 18 }}>
            <div>
              <label style={{
                display: 'block', fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: 16, color: 'var(--c-ink-soft)', marginBottom: 4,
              }}>from</label>
              <div style={{ borderBottom: '1.6px solid var(--c-ink)', paddingBottom: 6 }}>
                <input type="date" min={today} value={fromDate}
                  onChange={(e) => { setFromDate(e.target.value); setError(''); }} />
              </div>
            </div>
            <div>
              <label style={{
                display: 'block', fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: 16, color: 'var(--c-ink-soft)', marginBottom: 4,
              }}>to</label>
              <div style={{ borderBottom: '1.6px solid var(--c-ink)', paddingBottom: 6 }}>
                <input type="date" min={fromDate || today} value={toDate}
                  onChange={(e) => { setToDate(e.target.value); setError(''); }} />
              </div>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <label style={{
              display: 'block', fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 18, color: 'var(--c-ink-soft)', marginBottom: 2,
            }}>your name</label>
            <InkInput value={yourName}
              onChange={(v) => { setYourName(v); setError(''); }}
              placeholder="so the group knows it's you" onEnter={submit} />
          </div>

          {error && (
            <div className="shake" style={{ marginTop: 12, fontSize: 13, color: 'var(--c-rose)', fontWeight: 500 }}>
              ↳ {error}
            </div>
          )}
        </div>

        <BigCta onClick={submit} disabled={loading}>
          {loading ? 'creating…' : <><IconPlane size={18} /> Create trip link <IconArrowRight /></>}
        </BigCta>

        <div style={{ marginTop: 18, textAlign: 'center', fontSize: 12, color: 'var(--c-ink-faint)', lineHeight: 1.6 }}>
          no sign-up · works on any phone · link expires in 90 days
        </div>
      </div>
    </div>
  );
}
