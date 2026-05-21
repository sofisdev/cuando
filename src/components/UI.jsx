import { useRef, useEffect, useState } from 'react';
import { IconChevronLeft, IconArrowRight, IconCheck } from './Icons.jsx';

export function InkInput({ value, onChange, placeholder, type = 'text', autoFocus, onEnter, large, ...rest }) {
  const ref = useRef(null);
  useEffect(() => { if (autoFocus && ref.current) ref.current.focus(); }, [autoFocus]);
  return (
    <div style={{ position: 'relative' }}>
      <input
        ref={ref}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && onEnter) onEnter(); }}
        placeholder={placeholder}
        {...rest}
        style={{
          width: '100%',
          padding: large ? '14px 4px 12px' : '12px 4px 10px',
          background: 'transparent', border: 'none', outline: 'none',
          fontFamily: large ? 'var(--font-display)' : 'var(--font-body)',
          fontSize: large ? 30 : 17,
          fontWeight: large ? 600 : 500,
          color: 'var(--c-ink)',
        }}
      />
      <svg width="100%" height="6" viewBox="0 0 300 6" preserveAspectRatio="none"
        style={{ position: 'absolute', bottom: 2, left: 0, pointerEvents: 'none' }}>
        <path d="M 2 3 Q 75 1, 150 3 T 298 3" stroke="var(--c-ink)" strokeWidth="1.6"
              fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function BigCta({ children, onClick, disabled, secondary }) {
  const bg = secondary ? 'var(--c-bg-card)' : 'var(--c-accent)';
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="tap44"
      style={{
        position: 'relative', width: '100%', padding: '16px 18px',
        borderRadius: 18,
        background: disabled ? '#D8D2C0' : bg,
        color: 'var(--c-ink)',
        border: '1.8px solid var(--c-ink)',
        boxShadow: disabled ? 'none' : '3px 4px 0 var(--c-ink)',
        fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 17,
        letterSpacing: '0.01em',
        transition: 'transform 120ms ease, box-shadow 120ms ease',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      }}
      onMouseDown={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = 'translate(2px,3px)';
        e.currentTarget.style.boxShadow = '1px 1px 0 var(--c-ink)';
      }}
      onMouseUp={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '3px 4px 0 var(--c-ink)';
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '3px 4px 0 var(--c-ink)';
      }}
    >
      {children}
    </button>
  );
}

export function ConfettiBurst({ trigger }) {
  if (!trigger) return null;
  const colors = ['#E8B547', '#C95A4A', '#6B8E5A', '#8B4A2B', '#5B7BA0', '#2A2118'];
  const pieces = Array.from({ length: 18 }, (_, i) => {
    const ang = (i / 18) * Math.PI * 2;
    const dist = 60 + Math.random() * 50;
    return {
      dx: Math.cos(ang) * dist,
      dy: Math.sin(ang) * dist - 30,
      rz: (Math.random() - 0.5) * 540,
      color: colors[i % colors.length],
      shape: i % 3,
      delay: Math.random() * 80,
    };
  });
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {pieces.map((p, i) => (
        <span key={i} className="confetti-piece"
          style={{
            position: 'absolute', left: '50%', top: '40%',
            width: p.shape === 0 ? 10 : 8,
            height: p.shape === 1 ? 4 : 10,
            background: p.color,
            borderRadius: p.shape === 2 ? '50%' : 2,
            border: '1px solid var(--c-ink)',
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            '--rz': `${p.rz}deg`,
            animationDelay: `${p.delay}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function PageNav({ title, onBack, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 20px 8px', borderBottom: '1px solid rgba(28,22,16,0.1)',
    }}>
      <div style={{ width: 44, display: 'flex' }}>
        {onBack && (
          <button onClick={onBack} className="tap44" aria-label="Back"
            style={{
              border: 'none', background: 'transparent', padding: 10,
              borderRadius: 14, color: 'var(--c-ink)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
            <IconChevronLeft size={22} />
          </button>
        )}
      </div>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22,
      }}>{title}</div>
      <div style={{ minWidth: 44, display: 'flex', justifyContent: 'flex-end' }}>{right}</div>
    </div>
  );
}

export function StickyBar({ children }) {
  return (
    <div style={{
      position: 'sticky', bottom: 0,
      padding: '12px 20px 20px',
      background: 'linear-gradient(to bottom, rgba(226,214,181,0) 0%, var(--c-bg) 22%)',
    }}>
      <div style={{
        background: 'var(--c-bg)',
        border: '1.5px solid var(--c-ink)',
        borderRadius: 22,
        padding: '14px 14px 12px',
        boxShadow: '0 -2px 18px rgba(42,33,24,0.06)',
      }}>
        {children}
      </div>
    </div>
  );
}
