export const ymd = (d) => {
  const yr = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const da = String(d.getDate()).padStart(2, '0');
  return `${yr}-${mo}-${da}`;
};

export const parseYMD = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (d, n) => {
  const out = new Date(d);
  out.setDate(out.getDate() + n);
  return out;
};

export const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const monthLabel = (d) =>
  d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

export const dowShort = (d) =>
  d.toLocaleDateString('en-US', { weekday: 'short' });

export const dateLong = (d) =>
  d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export const dateMed = (d) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export function monthsBetween(from, to) {
  const out = [];
  const cur = new Date(from.getFullYear(), from.getMonth(), 1);
  const end = new Date(to.getFullYear(), to.getMonth(), 1);
  while (cur <= end) {
    out.push(new Date(cur));
    cur.setMonth(cur.getMonth() + 1);
  }
  return out;
}

export function monthGrid(monthDate) {
  const first = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
  const start = addDays(first, -first.getDay());
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}

export function rangeDays(from, to) {
  const out = [];
  let cur = new Date(from);
  while (cur <= to) {
    out.push(new Date(cur));
    cur = addDays(cur, 1);
  }
  return out;
}

export function dayRot(dateKey) {
  let h = 0;
  for (let i = 0; i < dateKey.length; i++) h = (h * 31 + dateKey.charCodeAt(i)) | 0;
  return (h % 11) - 5;
}

export const slugify = (s) =>
  (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 20) || 'trip';

export const linkFor = (name, id) => `${window.location.origin}/s/${id}`;

export function dayCounts(session, dateKey) {
  let yes = 0, maybe = 0, no = 0;
  const breakdown = { yes: [], maybe: [], no: [], waiting: [] };
  for (const p of session.participants) {
    const v = session.responses[p.id]?.[dateKey];
    if (v === 'yes') { yes++; breakdown.yes.push(p); }
    else if (v === 'maybe') { maybe++; breakdown.maybe.push(p); }
    else if (v === 'no') { no++; breakdown.no.push(p); }
    else { breakdown.waiting.push(p); }
  }
  return { yes, maybe, no, breakdown, total: session.participants.length };
}

export function dayScore(session, dateKey) {
  const c = dayCounts(session, dateKey);
  return c.yes + c.maybe * 0.5;
}

export function respondedCount(session) {
  let r = 0;
  for (const p of session.participants) {
    const map = session.responses[p.id];
    if (map && Object.keys(map).length > 0) r++;
  }
  return r;
}
