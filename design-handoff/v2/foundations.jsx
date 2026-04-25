// Foundations — color, type, space, motion, icons

function ColorTokens() {
  const T = window.T;
  const grp = (title, items) => (
    <div style={{ marginBottom: 18 }}>
      <window.SubLabel>{title}</window.SubLabel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
        {items.map(s => (
          <div key={s.name} style={{ borderRadius: 6, overflow: 'hidden', border: `1px solid ${T.hairline}` }}>
            <div style={{ background: s.val, height: 64 }} />
            <div style={{ padding: '8px 10px', background: T.surface, borderTop: `1px solid ${T.hairline}` }}>
              <div style={{ fontWeight: 600, fontSize: 12 }}>{s.name}</div>
              <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted }}>{s.val.toUpperCase()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <window.Page>
      <window.ArtboardHeader n={1} eyebrow="Foundations" title="Color" sub="Six neutrals, four primaries, four semantics. Every value resolves to a CSS variable. Always test contrast ≥4.5:1 for body text against the chosen surface." />

      {grp('Neutrals', [
        { name: 'bg', val: T.bg }, { name: 'bg-alt', val: T.bgAlt }, { name: 'surface', val: T.surface },
        { name: 'surface-alt', val: T.surfaceAlt }, { name: 'surface-sink', val: T.surfaceSink }, { name: 'hairline', val: T.hairline },
      ])}

      {grp('Ink', [
        { name: 'ink', val: T.ink }, { name: 'ink-soft', val: T.inkSoft }, { name: 'ink-muted', val: T.inkMuted },
        { name: 'ink-faint', val: T.inkFaint }, { name: 'border', val: T.border }, { name: 'hairline-strong', val: T.hairlineStrong },
      ])}

      {grp('Brand · orange', [
        { name: 'primary', val: T.primary }, { name: 'primary-hover', val: T.primaryHover }, { name: 'primary-deep', val: T.primaryDeep },
        { name: 'primary-soft', val: T.primarySoft }, { name: 'primary-softer', val: T.primarySofter }, { name: 'cream', val: T.cream },
      ])}

      {grp('Semantic · price signals & info', [
        { name: 'good', val: T.good }, { name: 'good-soft', val: T.goodSoft },
        { name: 'warn', val: T.warn }, { name: 'warn-soft', val: T.warnSoft },
        { name: 'bad', val: T.bad }, { name: 'info', val: T.info },
      ])}

      <div style={{ marginTop: 6, padding: '14px 18px', background: T.bgAlt, borderRadius: 6, fontFamily: T.mono, fontSize: 11.5, color: T.inkSoft, lineHeight: 1.6 }}>
        Pairing rules · ink on bg/surface · ink-soft for body · ink-muted for captions · primary fill always white text · good/warn/bad always paired with verbal label, never alone.
      </div>
    </window.Page>
  );
}

function Typography() {
  const T = window.T;
  const row = (label, sample, font, size, weight, lh, letter) => (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 220px', alignItems: 'baseline', gap: 16, padding: '12px 0', borderTop: `1px solid ${T.hairline}` }}>
      <div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted, letterSpacing: '0.08em' }}>{label}</div>
      <div style={{ fontFamily: font, fontSize: size, fontWeight: weight, lineHeight: lh, letterSpacing: letter, color: T.ink }}>{sample}</div>
      <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, textAlign: 'right' }}>{size}/{lh} · {weight} · {letter}</div>
    </div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={2} eyebrow="Foundations" title="Typography" sub="Archivo for ui & headlines · Geist Mono for prices, codes, timestamps. Two families. Five sizes for ui, three for data." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
        <div>
          <window.SubLabel>UI · Archivo</window.SubLabel>
          {row('display', 'Cheaper on Tuesday.', T.font, 32, 800, '1.04', '-0.03em')}
          {row('h1', 'BLR → DEL', T.font, 22, 700, '1.15', '-0.02em')}
          {row('h2', 'Best in past 30 days', T.font, 17, 700, '1.25', '-0.01em')}
          {row('h3', 'Tracking 6 sources', T.font, 14, 700, '1.3', '-0.005em')}
          {row('body', 'Tracked across 6 sources every 4 hours.', T.font, 13.5, 400, '1.5', '0')}
          {row('body-sm', 'matches 30-day average', T.font, 12, 400, '1.45', '0')}
          {row('label', 'DEPARTURE', T.mono, 11, 600, '1', '0.14em')}
        </div>
        <div>
          <window.SubLabel>Data · Geist Mono</window.SubLabel>
          {row('price-xl', '₹4,820', T.mono, 36, 700, '1', '-0.035em')}
          {row('price-lg', '₹6,140', T.mono, 22, 600, '1', '-0.02em')}
          {row('price-md', '₹5,560', T.mono, 16, 600, '1', '-0.015em')}
          {row('time', '07:25 → 09:55', T.mono, 13, 500, '1.2', '-0.005em')}
          {row('code', '6E · 2A41', T.mono, 12, 600, '1.2', '0')}
          {row('caption', 'updated 8m ago', T.mono, 11, 400, '1.4', '0.02em')}
          {row('table', '+₹420 · 24h', T.mono, 11.5, 500, '1.3', '0')}
        </div>
      </div>
    </window.Page>
  );
}

function SpaceRadiusElevation() {
  const T = window.T;
  return (
    <window.Page>
      <window.ArtboardHeader n={3} eyebrow="Foundations" title="Space · Radius · Elevation" sub="4-pt baseline. Tight radii. Borders carry weight; shadows are subtle and warm." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Spacing scale (px)</window.SubLabel>
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end' }}>
            {[2, 4, 8, 12, 16, 20, 24, 32, 48, 64].map(n => (
              <div key={n} style={{ textAlign: 'center' }}>
                <div style={{ width: n, height: n, background: T.primary, borderRadius: 1, marginBottom: 6 }} />
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted }}>{n}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.6 }}>
            8 = row gutter · 12 = card padding · 16 = section gap · 24 = page margin · 48 = block gap
          </div>
        </div>
        <div>
          <window.SubLabel>Radius</window.SubLabel>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[{ r: 4, n: 'sm · 4' }, { r: 6, n: 'md · 6' }, { r: 10, n: 'lg · 10' }, { r: 14, n: 'xl · 14' }, { r: 999, n: 'full · ∞' }].map(({ r, n }) => (
              <div key={n} style={{ textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, background: T.cream, border: `1px solid ${T.border}`, borderRadius: r }} />
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, marginTop: 6 }}>{n}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.6 }}>
            sm = chips/badges · md = cards/inputs · lg = panels · xl = sheets
          </div>
        </div>
        <div>
          <window.SubLabel>Elevation</window.SubLabel>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {[
              { n: 'flat', s: 'none', d: '+border' },
              { n: 'soft', s: T.shSoft, d: 'cards' },
              { n: 'lift', s: T.shLift, d: 'sheets' },
              { n: 'pop', s: T.shPop, d: 'modals' },
            ].map(s => (
              <div key={s.n} style={{ textAlign: 'center' }}>
                <div style={{ width: 76, height: 56, background: T.surface, borderRadius: 6, boxShadow: s.s, border: s.s === 'none' ? `1px solid ${T.hairline}` : 'none' }} />
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, marginTop: 6 }}>{s.n} · {s.d}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.6 }}>
            Shadows tint warm — orange-tinted, not gray.
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function MotionTokens() {
  const T = window.T;
  const row = (n, ms, ease, use) => (
    <div style={{ display: 'grid', gridTemplateColumns: '120px 80px 1fr 1fr', gap: 14, padding: '14px 0', borderTop: `1px solid ${T.hairline}`, fontSize: 13 }}>
      <div style={{ fontFamily: T.mono, fontWeight: 700, color: T.ink }}>{n}</div>
      <div style={{ fontFamily: T.mono, color: T.primary, fontWeight: 600 }}>{ms}ms</div>
      <div style={{ fontFamily: T.mono, color: T.inkSoft }}>{ease}</div>
      <div style={{ color: T.inkSoft }}>{use}</div>
    </div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={4} eyebrow="Foundations" title="Motion" sub="Six durations, three eases. Snappy and immediate — no springs, no overshoot. Always disable on prefers-reduced-motion." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '120px 80px 1fr 1fr', gap: 14, paddingBottom: 8, fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.12em' }}>
            <div>TOKEN</div><div>DUR</div><div>EASE</div><div>USE</div>
          </div>
          {row('instant', 60, 'linear', 'hover, focus rings')}
          {row('quick', 100, 'linear', 'chip select, toggle')}
          {row('base', 160, 'cubic-bezier(.32,.72,0,1)', 'price tick, fade')}
          {row('expand', 220, 'cubic-bezier(.32,.72,0,1)', 'rows, drawers')}
          {row('reveal', 320, 'cubic-bezier(.16,.84,.44,1)', 'sheets, modals')}
          {row('exit', 140, 'cubic-bezier(.4,0,1,1)', 'dismiss, undo')}
        </div>
        <div>
          <window.SubLabel>Patterns</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Price tick', 'Old digit fades down 2px, new digit fades up 2px. base + linear. No color flash.'],
              ['Chip select', 'Background swap only. No scale, no border collapse. quick + linear.'],
              ['Sheet present', 'reveal · slide up 24px while fading from 0→1. Backdrop fades to rgba(0,0,0,0.32).'],
              ['Toast', 'Slide down from top, 280ms, auto-dismiss after 4s with exit ease.'],
            ].map(([h, b]) => (
              <div key={h} style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 6, padding: 12 }}>
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.primary, fontWeight: 700, letterSpacing: '0.14em', marginBottom: 4 }}>{h.toUpperCase()}</div>
                <div style={{ fontSize: 12.5, color: T.inkSoft, lineHeight: 1.5 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function Iconography() {
  const T = window.T;
  const icons = [
    { d: 'M21 21l-5.2-5.2M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z', n: 'search' },
    { d: 'M2 12h20M14 4l8 8-8 8', n: 'arrow-right' },
    { d: 'M3 12h18M3 6h18M3 18h12', n: 'list' },
    { d: 'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0', n: 'bell' },
    { d: 'M3 18l4-6 4 4 5-7 5 7', n: 'trend-up' },
    { d: 'M3 6l4 6 4-4 5 7 5-7', n: 'trend-down' },
    { d: 'M12 2l3 6 6 .5-4.5 4 1.5 6-6-3.2L6 18.5 7.5 12.5 3 8.5l6-.5z', n: 'star' },
    { d: 'M3 8l9 6 9-6M3 8v10h18V8M3 8l9-5 9 5', n: 'mail' },
    { d: 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6l1 14h12l1-14', n: 'trash' },
    { d: 'M12 5v14M5 12h14', n: 'plus' },
    { d: 'M5 6l7 7 7-7M5 14l7 7 7-7', n: 'chevron' },
    { d: 'M3 5h18v4l-7 8v4l-4-2v-2L3 9z', n: 'filter' },
    { d: 'M5 13l4 4L19 7', n: 'check' },
    { d: 'M6 6l12 12M6 18L18 6', n: 'close' },
    { d: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', n: 'grid' },
    { d: 'M12 3v9l6 3', n: 'clock', extra: <circle cx="12" cy="12" r="10" /> },
  ];
  return (
    <window.Page>
      <window.ArtboardHeader n={5} eyebrow="Foundations" title="Iconography" sub="Phosphor-style outlines. 1.6px stroke at 24px (1.4 at 16, 1.8 at 32). Rounded caps. Fills only for selected nav state." />
      <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: 22 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 18 }}>
          {icons.map(i => (
            <div key={i.n} style={{ textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, background: T.bgAlt, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {i.extra}
                  <path d={i.d} />
                </svg>
              </div>
              <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, marginTop: 6 }}>{i.n}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, paddingTop: 16, borderTop: `1px solid ${T.hairline}`, display: 'flex', gap: 28, fontFamily: T.mono, fontSize: 11, color: T.inkSoft }}>
          <div><span style={{ color: T.ink, fontWeight: 700 }}>16px</span> · in dense rows</div>
          <div><span style={{ color: T.ink, fontWeight: 700 }}>20px</span> · in chips & inline</div>
          <div><span style={{ color: T.ink, fontWeight: 700 }}>24px</span> · default</div>
          <div><span style={{ color: T.ink, fontWeight: 700 }}>32px</span> · empty states & nav</div>
        </div>
      </div>
    </window.Page>
  );
}

Object.assign(window, { ColorTokens, Typography, SpaceRadiusElevation, MotionTokens, Iconography });
