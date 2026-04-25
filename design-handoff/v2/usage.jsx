// Usage — do/don't and final notes

function UsageDoDont() {
  const T = window.T;
  const Card = ({ ok, title, body, demo }) => (
    <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: 18, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: ok ? T.good : T.bad }} />
      <div style={{ fontFamily: T.mono, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', color: ok ? T.good : T.bad, marginBottom: 8, marginTop: 4 }}>{ok ? '✓ DO' : '✗ DON\'T'}</div>
      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 12.5, color: T.inkSoft, lineHeight: 1.5, marginBottom: 14 }}>{body}</div>
      <div style={{ background: T.bgAlt, borderRadius: 6, padding: 12, minHeight: 80 }}>{demo}</div>
    </div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={20} eyebrow="Usage" title="Do · Don't" sub="The sharpest part of the system. Read these before adding anything new." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        <Card ok title="Pair color with words" body="Verbal labels do the work. Color is reinforcement, not the sole signal."
          demo={<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><window.Tag kind="good">Good deal</window.Tag><span style={{ fontFamily: T.mono, fontSize: 12, color: T.inkSoft }}>17% below avg</span></div>} />
        <Card ok={false} title="Don't rely on color alone" body="Color-blind users and grayscale screens lose the meaning. Always include the verbal tag."
          demo={<div style={{ display: 'inline-block', width: 14, height: 14, background: T.good, borderRadius: 3 }} />} />

        <Card ok title="Numbers in mono" body="Prices, times, codes — all monospace. Tabular figures so digits align between rows."
          demo={<div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700 }}>₹4,820 · 07:25</div>} />

        <Card ok={false} title="Don't use proportional figures for prices" body="Adjacent prices drift left and right when digits aren't tabular. Scanning fails."
          demo={<div style={{ fontFamily: T.font, fontSize: 18, fontWeight: 700 }}>₹4,820<br />₹6,140</div>} />

        <Card ok title="One orange action per screen" body="Primary is the loudest tool you have. Reserve it for the single most important action."
          demo={<div style={{ display: 'flex', gap: 6 }}><div style={{ flex: 1, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 5, padding: '8px 10px', fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Set alert</div><div style={{ flex: 1, background: T.primary, color: '#fff', borderRadius: 5, padding: '8px 10px', fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Book</div></div>} />

        <Card ok={false} title="Don't paint a screen orange" body="Two primaries side-by-side cancel each other out. Decide which action wins."
          demo={<div style={{ display: 'flex', gap: 6 }}><div style={{ flex: 1, background: T.primary, color: '#fff', borderRadius: 5, padding: '8px 10px', fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Set alert</div><div style={{ flex: 1, background: T.primary, color: '#fff', borderRadius: 5, padding: '8px 10px', fontSize: 11, fontWeight: 700, textAlign: 'center' }}>Book</div></div>} />

        <Card ok title="Density beats decoration" body="Thin gaps, plain rows. Show 8 results, not 3. Users compare; decoration costs comparisons."
          demo={<div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>{[1,2,3,4].map(i => <div key={i} style={{ height: 10, background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 3 }} />)}</div>} />

        <Card ok={false} title="Don't pad rows with imagery" body="Photos of airline tails, hero gradients, decorative dividers — all push real data off the screen."
          demo={<div style={{ background: 'linear-gradient(135deg, #e8541c, #ff8a4f)', height: 60, borderRadius: 6 }} />} />

        <Card ok title="Cream highlights, not orange floods" body="The cheapest result wash uses cream — readable, calm, still visibly distinct."
          demo={<div style={{ background: T.cream, border: `1px solid ${T.primarySoft}`, borderRadius: 5, padding: '8px 10px', fontFamily: T.mono, fontSize: 12, fontWeight: 700 }}>₹4,820 · cheapest</div>} />
      </div>
    </window.Page>
  );
}

Object.assign(window, { UsageDoDont });
