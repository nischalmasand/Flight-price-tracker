// Cover & Principles

function Cover() {
  const T = window.T;
  const wrap = { width: '100%', height: '100%', background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 12, padding: 48, fontFamily: T.font, color: T.ink, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' };

  return (
    <div style={wrap}>
      {/* corner mark */}
      <div style={{ position: 'absolute', top: 24, right: 24, fontFamily: T.mono, fontSize: 11, color: T.inkMuted, letterSpacing: '0.14em' }}>v2 · 2026.04.25</div>

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <div style={{ width: 36, height: 36, background: T.primary, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18l4-6 4 4 5-7 5 7" /></svg>
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.02em' }}>JapTrack</div>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.12em' }}>DESIGN SYSTEM</div>
        </div>
      </div>

      <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 0.98, marginBottom: 14 }}>
        Sunrise<br />Utility.
      </div>
      <div style={{ fontSize: 17, color: T.inkSoft, lineHeight: 1.5, maxWidth: 480, marginBottom: 28 }}>
        A mobile-first system for a flight price tracker. Vivid orange against near-white surfaces.
        Tight grotesk for ui, monospace for every number, code, and timestamp. Built for dense
        comparison and instant scannability — no decoration that doesn't earn its place.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 'auto' }}>
        {[
          { v: '6', l: 'tracked sources' },
          { v: '4h', l: 'refresh cadence' },
          { v: '390px', l: 'design width' },
        ].map(s => (
          <div key={s.l} style={{ background: T.bgAlt, borderRadius: 6, padding: '14px 16px' }}>
            <div style={{ fontFamily: T.mono, fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: T.ink }}>{s.v}</div>
            <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ borderTop: `1px solid ${T.hairline}`, marginTop: 28, paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontFamily: T.mono, fontSize: 11, color: T.inkMuted, letterSpacing: '0.04em' }}>
        <span>01 Foundations  ·  02 Components  ·  03 App  ·  04 Flow  ·  05 Usage</span>
        <span>JapTrack / DS</span>
      </div>
    </div>
  );
}

function Principles() {
  const T = window.T;
  const items = [
    { n: '01', t: 'Numbers are the hero.', b: 'Prices, times, durations are monospace and tabular. Never disguised, never decorated.' },
    { n: '02', t: 'Words explain price.', b: '"Good deal", "Going up", "Typical" — verbal labels do the work. Color reinforces, never replaces.' },
    { n: '03', t: 'Density is kindness.', b: 'Thin gaps, tight rows. Users compare 8 flights at once — show 8, not 3.' },
    { n: '04', t: 'Calm chrome.', b: 'Surfaces stay near-white. Orange appears at decision moments — search, alert, cheapest.' },
    { n: '05', t: 'No false motion.', b: 'Animations are 100–220ms, linear or near-linear. Numbers cross-fade. No springs, no bounces.' },
    { n: '06', t: 'Mobile thumbs first.', b: 'All taps ≥44px. Primary actions reachable with one hand. Bottom-anchored CTAs.' },
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, padding: 36, fontFamily: T.font, color: T.ink, overflow: 'hidden' }}>
      <window.SecLabel>Principles</window.SecLabel>
      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 24 }}>Six rules,<br />in order of importance.</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {items.map(it => (
          <div key={it.n} style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: 14, paddingBottom: 14, borderBottom: `1px solid ${T.hairline}` }}>
            <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700, color: T.primary }}>{it.n}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{it.t}</div>
              <div style={{ fontSize: 13, color: T.inkSoft, lineHeight: 1.5 }}>{it.b}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Cover, Principles });
