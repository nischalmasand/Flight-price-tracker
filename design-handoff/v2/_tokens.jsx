// Sunrise Utility — design tokens + shared primitives
// Used by every v2 file. Imports nothing; assigns to window.

const T = {
  // Color — neutrals
  bg: '#fafaf7',
  bgAlt: '#f4f1eb',
  surface: '#ffffff',
  surfaceAlt: '#f4f1eb',
  surfaceSink: '#ebe6dc',
  ink: '#161412',
  inkSoft: '#4a443d',
  inkMuted: '#857d72',
  inkFaint: '#b3aa9d',
  hairline: '#ece7df',
  hairlineStrong: '#dcd5c8',
  border: '#d6cfc4',

  // Color — brand
  primary: '#e8541c',
  primaryHover: '#d04812',
  primaryDeep: '#b53806',
  primarySoft: '#fde4d4',
  primarySofter: '#fff3e8',
  cream: '#fff3e6',

  // Color — semantic (price signals)
  good: '#2f6d3a',
  goodSoft: '#d6e8d6',
  goodSofter: '#ecf3eb',
  warn: '#b56a00',
  warnSoft: '#f7e4c2',
  warnSofter: '#fcf3df',
  bad: '#a63124',
  badSoft: '#f0d4cd',

  // Color — info / focus
  info: '#1c5fb8',
  infoSoft: '#dbe7f7',

  // Type
  font: "'Archivo', system-ui, sans-serif",
  mono: "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace",

  // Radius
  rSm: 4, rMd: 6, rLg: 10, rXl: 14, rFull: 999,

  // Shadow
  shSoft: '0 1px 2px rgba(22,20,18,0.05), 0 4px 12px -4px rgba(232,84,28,0.10)',
  shLift: '0 2px 4px rgba(22,20,18,0.06), 0 12px 28px -8px rgba(232,84,28,0.18)',
  shPop:  '0 4px 8px rgba(22,20,18,0.08), 0 24px 48px -10px rgba(232,84,28,0.24)',
  shInset:'inset 0 0 0 1px #ece7df',
  shFocus:'0 0 0 4px #fde4d4',
};
window.T = T;

// ─── Shared primitives ─────────────────────────────────────
// Section label (mono, uppercase, with a stage number)
function SecLabel({ n, children, accent }) {
  return (
    <div style={{ fontFamily: T.mono, fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: accent || T.inkMuted, marginBottom: 10, fontWeight: 600 }}>
      {n != null && <span style={{ color: T.primary, marginRight: 8 }}>{String(n).padStart(2, '0')}</span>}
      {children}
    </div>
  );
}

// Big H1 in the page header
function ArtboardHeader({ n, eyebrow, title, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <SecLabel n={n}>{eyebrow}</SecLabel>
      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', color: T.ink, lineHeight: 1.1 }}>{title}</div>
      {sub && <div style={{ color: T.inkSoft, fontSize: 13.5, marginTop: 6, maxWidth: 720, lineHeight: 1.5 }}>{sub}</div>}
    </div>
  );
}

// Subsection label inside a panel
function SubLabel({ children }) {
  return (
    <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: T.inkMuted, marginBottom: 10, fontWeight: 600 }}>{children}</div>
  );
}

// Tag pill — small uppercase mono badge
function Tag({ children, kind = 'neutral' }) {
  const map = {
    neutral: { bg: T.surfaceAlt, fg: T.inkSoft },
    good:    { bg: T.goodSoft, fg: T.good },
    warn:    { bg: T.warnSoft, fg: T.warn },
    bad:     { bg: T.badSoft, fg: T.bad },
    primary: { bg: T.primarySoft, fg: T.primaryDeep },
    info:    { bg: T.infoSoft, fg: T.info },
    inverse: { bg: T.ink, fg: '#fff' },
  };
  const c = map[kind] || map.neutral;
  return (
    <span style={{ background: c.bg, color: c.fg, padding: '2px 7px', borderRadius: 3, fontWeight: 700, fontSize: 10, fontFamily: T.mono, letterSpacing: '0.05em', display: 'inline-block', textTransform: 'uppercase' }}>{children}</span>
  );
}

// Sparkline — compact, sharp
function Sparkline({ data, color, w = 220, h = 56, fillOpacity = 0.10, showLast = true, dashed = false }) {
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => [i / (data.length - 1) * w, h - ((v - min) / range) * (h - 6) - 3]);
  const d = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = d + ` L ${w} ${h} L 0 ${h} Z`;
  const last = pts[pts.length - 1];
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <path d={area} fill={color} opacity={fillOpacity} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? '3 3' : undefined} />
      {showLast && <circle cx={last[0]} cy={last[1]} r={3} fill={color} />}
    </svg>
  );
}

// Card — simple bordered container
function Card({ children, style, sink, padded = true }) {
  return (
    <div style={{
      background: sink ? T.surfaceAlt : T.surface,
      border: `1px solid ${T.hairline}`,
      borderRadius: T.rLg,
      padding: padded ? 20 : 0,
      ...style,
    }}>{children}</div>
  );
}

// Page wrapper — used by every artboard
function Page({ children, bg }) {
  return (
    <div style={{ width: '100%', height: '100%', background: bg || T.bg, padding: 36, fontFamily: T.font, color: T.ink, overflow: 'hidden' }}>
      {children}
    </div>
  );
}

// Mobile frame for sample screens — 390×844
function Phone({ children }) {
  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, padding: 16, fontFamily: T.font, color: T.ink, overflow: 'hidden' }}>
      <div style={{ background: T.bg, height: '100%', borderRadius: 32, border: `1px solid ${T.hairlineStrong}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: T.shLift }}>
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 22px 6px', fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.ink }}>
      <span>9:41</span>
      <div style={{ display: 'flex', gap: 5, alignItems: 'center', fontFamily: T.mono, fontSize: 11 }}>
        <span>●●●●●</span>
        <span style={{ marginLeft: 4 }}>5G</span>
        <span style={{ marginLeft: 4 }}>▮▮▮</span>
      </div>
    </div>
  );
}

function TabBar({ active = 1 }) {
  const items = [
    { l: 'Search', i: 'M21 21l-5.2-5.2M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z' },
    { l: 'Watching', i: 'M3 18l4-6 4 4 5-7 5 7' },
    { l: 'Alerts', i: 'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0' },
    { l: 'You', i: 'M20 21a8 8 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z' },
  ];
  return (
    <div style={{ borderTop: `1px solid ${T.hairline}`, background: T.surface, padding: '8px 12px 14px', display: 'flex', justifyContent: 'space-around' }}>
      {items.map((it, i) => (
        <div key={it.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: i === active ? T.primary : T.inkMuted }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={i === active ? 2 : 1.6} strokeLinecap="round" strokeLinejoin="round"><path d={it.i} /></svg>
          <span style={{ fontFamily: T.mono, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{it.l}</span>
        </div>
      ))}
    </div>
  );
}

// Stylized airline mark (initials block)
function AirlineMark({ code, size = 32 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: 4, background: T.surfaceAlt, color: T.ink, fontFamily: T.mono, fontSize: size * 0.36, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{code}</div>
  );
}

Object.assign(window, { SecLabel, ArtboardHeader, SubLabel, Tag, Sparkline, Card, Page, Phone, StatusBar, TabBar, AirlineMark });
