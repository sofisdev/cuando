export function IconChevronLeft({ size = 22, stroke = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5 Q 9 11 8 12 Q 9 13 15 19" />
    </svg>
  );
}

export function IconClose({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round">
      <path d="M6 6 Q 12 11 18 18" />
      <path d="M18 6 Q 12 11 6 18" />
    </svg>
  );
}

export function IconCopy({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="8" width="11" height="12" rx="2" />
      <path d="M5 16 V 6 Q 5 4.5 6.5 4.5 H 14" />
    </svg>
  );
}

export function IconCheck({ size = 18, stroke = 2.4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12 Q 9 16 11 17 Q 14 11 19 6" />
    </svg>
  );
}

export function IconShare({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4 V 14" />
      <path d="M8 8 Q 10 5.5 12 4 Q 14 5.5 16 8" />
      <path d="M5 13 V 19 Q 5 20 6 20 H 18 Q 19 20 19 19 V 13" />
    </svg>
  );
}

export function IconArrowRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12 H 19" />
      <path d="M14 6 Q 17 9 19 12 Q 17 15 14 18" />
    </svg>
  );
}

export function IconCalendar({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="6" width="17" height="14" rx="2" />
      <path d="M3.5 10 H 20.5" />
      <path d="M8 4 V 7.5" />
      <path d="M16 4 V 7.5" />
    </svg>
  );
}

export function IconResults({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19 V 11" />
      <path d="M10 19 V 5" />
      <path d="M16 19 V 14" />
      <path d="M22 19 V 8" />
    </svg>
  );
}

export function IconWhatsApp({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5 Q 4 4 5 4 H 19 Q 20 4 20 5 V 15 Q 20 16 19 16 H 10 L 6 20 V 16 H 5 Q 4 16 4 15 Z" />
      <path d="M8 9 H 16" />
      <path d="M8 12 H 13" />
    </svg>
  );
}

export function IconEdit({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19 L 5 17 L 15 7 L 17 9 L 7 19 Z" />
      <path d="M14 8 L 16 6 Q 17 5 18 6 L 18.5 6.5 Q 19 7.5 18 8 L 16 10" />
    </svg>
  );
}

export function IconStar({ size = 18, fill = 'none' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 L 14.4 9 L 21 9.5 L 16 14 L 17.5 20.5 L 12 17 L 6.5 20.5 L 8 14 L 3 9.5 L 9.6 9 Z" />
    </svg>
  );
}

export function IconPlane({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 13 L 10 12 L 14 4 Q 15 3 16 4 Q 17 5 16 6 L 13 12 L 21 14 L 19 16 L 12 14 L 9 18 L 11 19 L 9 20 L 7 18 L 5 16 L 6 14 Z" />
    </svg>
  );
}

export function StickerYes({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <ellipse cx="20" cy="20" rx="16" ry="14" fill="#2F6B3A" stroke="#1C1610" strokeWidth="1.6" />
      <path d="M11 21 Q 15 26 18 27 Q 23 19 30 13"
        stroke="#F6EFD8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function StickerMaybe({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <ellipse cx="20" cy="20" rx="16" ry="14" fill="#E07A1F" stroke="#1C1610" strokeWidth="1.6" />
      <path d="M14 16 Q 16 11 20 11 Q 26 11 26 16 Q 26 19 22 21 Q 20 22 20 25"
        stroke="#F6EFD8" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="20" cy="29.5" r="1.5" fill="#F6EFD8" />
    </svg>
  );
}

export function Avatar({ name, size = 28, you = false }) {
  const initial = (name || '?').charAt(0).toUpperCase();
  let h = 0;
  for (let i = 0; i < (name || '').length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  const palette = ['#E8B547', '#C95A4A', '#6B8E5A', '#8B4A2B', '#5B7BA0', '#B5739B'];
  const bg = you ? '#2A2118' : palette[Math.abs(h) % palette.length];
  const fg = you ? '#FBF7EA' : '#2A2118';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: size, height: size, borderRadius: '50%',
      background: bg, color: fg,
      fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size * 0.55,
      border: '1.5px solid var(--c-ink)',
      transform: `rotate(${(Math.abs(h) % 9) - 4}deg)`,
      flexShrink: 0,
    }}>{initial}</span>
  );
}

export function Chip({ children, color = 'var(--c-ink)', bg = 'transparent' }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      border: '1.5px solid var(--c-ink)', background: bg, color,
      fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 12,
    }}>{children}</span>
  );
}
