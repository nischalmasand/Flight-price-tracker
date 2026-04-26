// Core components — buttons, inputs, chips, toggles, feedback, states

function Buttons() {
  const T = window.T;
  const base = { fontFamily: T.font, fontSize: 13.5, fontWeight: 700, letterSpacing: '-0.005em', borderRadius: 6, padding: '10px 16px', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 };
  const Variant = ({ name, btn, sub }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
      {btn}
      <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{name}</div>
      {sub && <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkFaint }}>{sub}</div>}
    </div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={6} eyebrow="Components" title="Buttons" sub="Five variants × three sizes. Primary is the only orange — use sparingly. Inverted (black) for destructive-but-neutral actions like 'Set alert'." />

      <window.SubLabel>Variants · md</window.SubLabel>
      <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', marginBottom: 28 }}>
        <Variant name="primary" btn={<button style={{ ...base, background: T.primary, color: '#fff' }}>Track price</button>} />
        <Variant name="secondary" btn={<button style={{ ...base, background: T.surface, color: T.ink, boxShadow: `inset 0 0 0 1px ${T.border}` }}>Compare 6 sites</button>} />
        <Variant name="ghost" btn={<button style={{ ...base, background: 'transparent', color: T.ink }}>Cancel</button>} />
        <Variant name="inverted" btn={<button style={{ ...base, background: T.ink, color: '#fff' }}>Set alert</button>} />
        <Variant name="destructive" btn={<button style={{ ...base, background: T.bad, color: '#fff' }}>Stop tracking</button>} />
      </div>

      <window.SubLabel>Sizes</window.SubLabel>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 28 }}>
        <Variant name="sm · 32px" btn={<button style={{ ...base, fontSize: 11.5, padding: '6px 11px', background: T.primary, color: '#fff' }}>Search</button>} />
        <Variant name="md · 40px (default)" btn={<button style={{ ...base, background: T.primary, color: '#fff' }}>Search flights</button>} />
        <Variant name="lg · 52px · full-width on mobile" btn={<button style={{ ...base, fontSize: 15, padding: '15px 22px', background: T.primary, color: '#fff' }}>Search flights</button>} />
      </div>

      <window.SubLabel>States</window.SubLabel>
      <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
        <Variant name="default" btn={<button style={{ ...base, background: T.primary, color: '#fff' }}>Track price</button>} />
        <Variant name="hover" btn={<button style={{ ...base, background: T.primaryHover, color: '#fff' }}>Track price</button>} />
        <Variant name="focus" btn={<button style={{ ...base, background: T.primary, color: '#fff', boxShadow: T.shFocus }}>Track price</button>} />
        <Variant name="loading" btn={<button style={{ ...base, background: T.primary, color: '#fff', opacity: 0.85 }}><span style={{ width: 12, height: 12, border: '1.5px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block' }} />Tracking…</button>} />
        <Variant name="disabled" btn={<button disabled style={{ ...base, background: T.surfaceAlt, color: T.inkFaint, cursor: 'not-allowed' }}>Track price</button>} />
      </div>

      <window.SubLabel>Icon buttons</window.SubLabel>
      <div style={{ display: 'flex', gap: 14 }}>
        <Variant name="square" btn={<button style={{ ...base, padding: 8, background: T.surface, boxShadow: `inset 0 0 0 1px ${T.border}` }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18M8 5V3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 5l1 16h12l1-16" /></svg></button>} />
        <Variant name="round" btn={<button style={{ ...base, padding: 10, background: T.primary, color: '#fff', borderRadius: 999 }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></button>} />
        <Variant name="with label" btn={<button style={{ ...base, background: T.surface, color: T.ink, boxShadow: `inset 0 0 0 1px ${T.border}` }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18v4l-7 8v4l-4-2v-2L3 9z" /></svg>Filter</button>} />
      </div>
    </window.Page>
  );
}

function Inputs() {
  const T = window.T;
  const fieldLabel = { fontFamily: T.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', color: T.inkMuted, marginBottom: 6, textTransform: 'uppercase' };
  const Field = ({ children, focused, error }) => (
    <div style={{ background: T.surface, border: `${focused ? 2 : 1}px solid ${error ? T.bad : focused ? T.primary : T.border}`, borderRadius: 6, padding: focused ? '11px 13px' : '12px 14px', boxShadow: focused ? T.shFocus : 'none' }}>{children}</div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={7} eyebrow="Components" title="Inputs & selectors" sub="Inputs are flat, single-border, with a sharp focus ring. Labels live above the field, in mono. Helper text below in body-sm." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Text input · default / focused / error</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
            <div>
              <div style={fieldLabel}>From</div>
              <Field><div style={{ fontSize: 15, fontWeight: 600 }}>Bengaluru</div><div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>BLR · Kempegowda Intl.</div></Field>
            </div>
            <div>
              <div style={fieldLabel}>To · focused</div>
              <Field focused><div style={{ fontSize: 15, fontWeight: 600 }}>Delhi<span style={{ background: T.primary, width: 1.5, height: 16, display: 'inline-block', verticalAlign: -2, marginLeft: 2 }} /></div><div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>type to search…</div></Field>
            </div>
            <div>
              <div style={fieldLabel}>To · error</div>
              <Field error><div style={{ fontSize: 15, fontWeight: 600 }}>Delli</div></Field>
              <div style={{ fontFamily: T.mono, fontSize: 11, color: T.bad, marginTop: 6 }}>No airport matches "Delli". Did you mean Delhi?</div>
            </div>
          </div>

          <window.SubLabel>Date / passenger selector</window.SubLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
            <Field><div style={fieldLabel}>Depart</div><div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 600 }}>Tue 12 May</div></Field>
            <Field><div style={fieldLabel}>Return</div><div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 600, color: T.inkMuted }}>One way</div></Field>
          </div>
          <Field><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><div style={fieldLabel}>Passengers</div><div style={{ fontSize: 14, fontWeight: 600 }}>1 adult · Economy</div></div><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l7 7 7-7" /></svg></div></Field>
        </div>

        <div>
          <window.SubLabel>Search field with icon</window.SubLabel>
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 21l-5.2-5.2M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" /></svg>
            <div style={{ fontSize: 14, color: T.inkMuted }}>Search city or airport…</div>
          </div>

          <window.SubLabel>Segmented control</window.SubLabel>
          <div style={{ display: 'inline-flex', background: T.surfaceAlt, padding: 3, borderRadius: 6, marginBottom: 22 }}>
            {['One way', 'Round trip', 'Multi-city'].map((l, i) => (
              <div key={l} style={{ padding: '7px 14px', fontSize: 12.5, fontWeight: 700, fontFamily: T.font, borderRadius: 4, background: i === 0 ? T.surface : 'transparent', color: i === 0 ? T.ink : T.inkSoft, boxShadow: i === 0 ? '0 1px 2px rgba(0,0,0,0.06)' : 'none' }}>{l}</div>
            ))}
          </div>

          <window.SubLabel>Stepper · passengers</window.SubLabel>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 22 }}>
            <button style={{ width: 32, height: 32, borderRadius: 6, border: `1px solid ${T.border}`, background: T.surface, fontFamily: T.mono, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>−</button>
            <div style={{ minWidth: 32, textAlign: 'center', fontFamily: T.mono, fontSize: 16, fontWeight: 700 }}>1</div>
            <button style={{ width: 32, height: 32, borderRadius: 6, border: `1px solid ${T.border}`, background: T.surface, fontFamily: T.mono, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>+</button>
            <span style={{ fontSize: 13, color: T.inkSoft, marginLeft: 8 }}>Adults</span>
          </div>

          <window.SubLabel>Slider · price ceiling</window.SubLabel>
          <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 6, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontFamily: T.mono, fontSize: 11 }}>
              <span style={{ color: T.inkMuted }}>Alert below</span>
              <span style={{ color: T.ink, fontWeight: 700 }}>₹4,500</span>
            </div>
            <div style={{ height: 4, background: T.surfaceAlt, borderRadius: 999, position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, width: '38%', height: '100%', background: T.primary, borderRadius: 999 }} />
              <div style={{ position: 'absolute', left: '38%', top: -8, width: 20, height: 20, background: T.primary, borderRadius: '50%', transform: 'translateX(-50%)', border: '3px solid #fff', boxShadow: T.shSoft }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: T.mono, fontSize: 10, color: T.inkMuted }}>
              <span>₹3,000</span><span>₹8,000</span>
            </div>
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function ChipsToggles() {
  const T = window.T;
  return (
    <window.Page>
      <window.ArtboardHeader n={8} eyebrow="Components" title="Chips & toggles" sub="Square chips at radius 5. Selected = ink fill, white text. Verbal price tags use mono uppercase + tinted background. Toggles are square — match the chip language." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Filter chips</window.SubLabel>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 22 }}>
            {[
              { l: 'All', on: true }, { l: 'Non-stop' }, { l: '< ₹6,000' }, { l: 'Morning' }, { l: 'IndiGo' }, { l: 'Refundable' },
              { l: '+ More filters', icon: true },
            ].map(c => (
              <div key={c.l} style={{ fontFamily: T.font, fontSize: 12.5, fontWeight: 700, padding: '6px 12px', borderRadius: 5, background: c.on ? T.ink : T.surface, color: c.on ? '#fff' : T.ink, border: c.on ? 'none' : `1px solid ${T.border}` }}>{c.l}</div>
            ))}
          </div>

          <window.SubLabel>Removable chip · selected filter</window.SubLabel>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 22 }}>
            {['Non-stop', '< ₹6,000', 'Morning'].map(l => (
              <div key={l} style={{ fontFamily: T.font, fontSize: 12.5, fontWeight: 700, padding: '6px 8px 6px 12px', borderRadius: 5, background: T.primarySoft, color: T.primaryDeep, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {l}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={T.primaryDeep} strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M6 18L18 6" /></svg>
              </div>
            ))}
            <div style={{ fontFamily: T.font, fontSize: 12.5, fontWeight: 600, padding: '6px 10px', color: T.inkMuted, textDecoration: 'underline', cursor: 'pointer' }}>Clear all</div>
          </div>

          <window.SubLabel>Verbal price tags</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}><window.Tag kind="good">Good deal</window.Tag><span style={{ color: T.inkSoft }}>17% below 30-day average</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}><window.Tag kind="warn">Going up</window.Tag><span style={{ color: T.inkSoft }}>+₹420 in last 24h</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}><window.Tag kind="neutral">Typical</window.Tag><span style={{ color: T.inkSoft }}>matches 30-day average</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}><window.Tag kind="bad">Above avg</window.Tag><span style={{ color: T.inkSoft }}>+24% from 30-day average</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}><window.Tag kind="primary">Cheapest</window.Tag><span style={{ color: T.inkSoft }}>across all 6 sources</span></div>
          </div>
        </div>

        <div>
          <window.SubLabel>Switch · square</window.SubLabel>
          <div style={{ display: 'flex', gap: 22, alignItems: 'center', marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 22, background: T.primary, borderRadius: 4, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 2, left: 20, width: 18, height: 18, background: '#fff', borderRadius: 2 }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>Tracking</div>
                <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>checks every 4h</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 22, background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: 4, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 1, left: 1, width: 18, height: 18, background: '#fff', borderRadius: 2, border: `1px solid ${T.border}` }} />
              </div>
              <div style={{ fontSize: 13, color: T.inkSoft }}>Off</div>
            </div>
          </div>

          <window.SubLabel>Checkbox & radio</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
            {[
              { type: 'check', on: true, l: 'Non-stop only' },
              { type: 'check', on: false, l: '1 stop allowed' },
              { type: 'check', on: false, l: '2+ stops' },
            ].map((it, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: 3, background: it.on ? T.primary : T.surface, border: `1px solid ${it.on ? T.primary : T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {it.on && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>}
                </div>
                <span style={{ fontSize: 13.5 }}>{it.l}</span>
              </div>
            ))}
          </div>

          <window.SubLabel>Radio · cabin class</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { on: true, l: 'Economy', sub: 'cheapest available' },
              { on: false, l: 'Premium economy' },
              { on: false, l: 'Business' },
            ].map((it, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: T.surface, border: `1.5px solid ${it.on ? T.primary : T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {it.on && <div style={{ width: 8, height: 8, borderRadius: '50%', background: T.primary }} />}
                </div>
                <span style={{ fontSize: 13.5, fontWeight: it.on ? 700 : 400 }}>{it.l}</span>
                {it.sub && <span style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>· {it.sub}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function Feedback() {
  const T = window.T;
  return (
    <window.Page>
      <window.ArtboardHeader n={9} eyebrow="Components" title="Feedback" sub="Toasts slide from top. Banners are inline above content. Modals appear on lift shadow over a 32% backdrop." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Toast · success / info / error</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            {[
              { kind: 'good', icon: 'M5 13l4 4L19 7', t: 'Tracking BLR → DEL', s: 'We\'ll alert you if it drops below ₹4,500' },
              { kind: 'info', icon: 'M12 8v4M12 16h.01', t: 'Refreshing prices', s: 'Last checked 4 hours ago' },
              { kind: 'bad',  icon: 'M6 6l12 12M6 18L18 6', t: 'Couldn\'t reach EaseMyTrip', s: 'Showing 5 of 6 sources' },
            ].map((tt, i) => (
              <div key={i} style={{ background: T.ink, color: '#fff', borderRadius: 8, padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10, boxShadow: T.shLift }}>
                <div style={{ width: 22, height: 22, borderRadius: 4, background: tt.kind === 'good' ? T.good : tt.kind === 'bad' ? T.bad : T.info, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={tt.icon} /></svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{tt.t}</div>
                  <div style={{ fontSize: 12, color: '#cbc4b8', marginTop: 2 }}>{tt.s}</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#857d72" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M6 18L18 6" /></svg>
              </div>
            ))}
          </div>

          <window.SubLabel>Banner · inline</window.SubLabel>
          <div style={{ background: T.warnSoft, border: `1px solid ${T.warn}33`, borderRadius: 6, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.warn} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 1 }}><path d="M12 9v4M12 17h.01M10.3 3.86l-8.58 14.86A2 2 0 0 0 3.44 22h17.12a2 2 0 0 0 1.72-3.28L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: T.warn }}>Prices for this date are climbing fast</div>
              <div style={{ fontSize: 12.5, color: T.inkSoft, marginTop: 2 }}>Average is up 18% in 7 days. Consider booking soon.</div>
            </div>
          </div>
        </div>

        <div>
          <window.SubLabel>Modal · price alert confirm</window.SubLabel>
          <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: 22, boxShadow: T.shPop, maxWidth: 360 }}>
            <div style={{ width: 36, height: 36, background: T.primarySoft, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.primaryDeep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" /></svg>
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.015em', marginBottom: 6 }}>Set price alert?</div>
            <div style={{ fontSize: 13, color: T.inkSoft, lineHeight: 1.5, marginBottom: 18 }}>
              We'll notify you if BLR → DEL drops below <span style={{ fontFamily: T.mono, fontWeight: 700, color: T.ink }}>₹4,500</span>. You can change this any time.
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ flex: 1, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.surface, color: T.ink, border: `1px solid ${T.border}`, borderRadius: 6, padding: '11px 16px', cursor: 'pointer' }}>Cancel</button>
              <button style={{ flex: 1, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '11px 16px', cursor: 'pointer' }}>Set alert</button>
            </div>
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function States() {
  const T = window.T;
  const Box = ({ children }) => (
    <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: 28, textAlign: 'center', height: 360, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>{children}</div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={10} eyebrow="Components" title="Empty · Loading · Error" sub="Always offer a next action. Loading uses skeletons that match real content shape." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <Box>
          <div style={{ width: 48, height: 48, background: T.bgAlt, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18l4-6 4 4 5-7 5 7" /></svg>
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Nothing tracked yet</div>
          <div style={{ fontSize: 13, color: T.inkSoft, lineHeight: 1.5, marginBottom: 16, maxWidth: 240 }}>Search a route and tap "Track price" — we'll watch 6 sources every 4 hours.</div>
          <button style={{ fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '10px 16px', cursor: 'pointer' }}>Search flights</button>
        </Box>

        <Box>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ background: T.bgAlt, borderRadius: 6, padding: '14px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 28, height: 28, background: T.surfaceSink, borderRadius: 4 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ height: 10, background: T.surfaceSink, borderRadius: 3, marginBottom: 6, width: '60%' }} />
                  <div style={{ height: 8, background: T.surfaceSink, borderRadius: 3, width: '40%', opacity: 0.7 }} />
                </div>
                <div style={{ height: 14, width: 50, background: T.surfaceSink, borderRadius: 3 }} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, fontFamily: T.mono, fontSize: 11, color: T.inkMuted, letterSpacing: '0.1em' }}>LOADING · CHECKING 6 SOURCES</div>
        </Box>

        <Box>
          <div style={{ width: 48, height: 48, background: T.badSoft, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={T.bad} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4M12 17h.01M10.3 3.86l-8.58 14.86A2 2 0 0 0 3.44 22h17.12a2 2 0 0 0 1.72-3.28L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Couldn't load prices</div>
          <div style={{ fontSize: 13, color: T.inkSoft, lineHeight: 1.5, marginBottom: 16, maxWidth: 240 }}>Network error reaching our servers. Cached prices may be up to 4 hours old.</div>
          <button style={{ fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.ink, color: '#fff', border: 'none', borderRadius: 6, padding: '10px 16px', cursor: 'pointer' }}>Try again</button>
        </Box>
      </div>
    </window.Page>
  );
}

// StarButton — toggles a flight as a favorite. Sits inside FlightCard's
// `actions` slot. 32×32 hit area; 18px icon. Starred = primary fill.
// Status indicator, not a CTA — does not violate "one orange action per screen"
// because it's smaller than the rectangular CTA and lives inside a row.
function StarButton({ starred, hover, size = 32 }) {
  const T = window.T;
  // Filled star path — used when starred. Outline = same path, fill="none".
  const starD = 'M12 2.5l3.09 6.26 6.91 1-5 4.87L18.18 22 12 18.27 5.82 22 7 14.63 2 9.76l6.91-1L12 2.5z';
  const stroke = starred ? T.primary : (hover ? T.ink : T.inkMuted);
  const fill = starred ? T.primary : 'none';
  const bg = starred ? T.primarySofter : (hover ? T.surfaceAlt : 'transparent');
  return (
    <button style={{
      width: size,
      height: size,
      borderRadius: 6,
      background: bg,
      border: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      transition: 'background 120ms ease',
    }}>
      <svg width={18} height={18} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d={starD} /></svg>
    </button>
  );
}

function StarButtonSpec() {
  const T = window.T;
  const Demo = ({ name, sub, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
      <div style={{ width: 56, height: 56, background: T.surface, border: `1px dashed ${T.hairlineStrong}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
      <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{name}</div>
      {sub && <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkFaint }}>{sub}</div>}
    </div>
  );
  // Show how it sits inside a real row context too, to prove it doesn't fight
  // the orange CTA.
  const InContextRow = () => (
    <div style={{ background: T.cream, border: `1px solid ${T.primarySoft}`, borderRadius: 6, padding: '12px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <window.AirlineMark code="NH" size={32} />
        <div style={{ minWidth: 90 }}>
          <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>06:55</div>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>ANA · NH 828</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center', padding: '0 6px' }}>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>11h 30m</div>
          <div style={{ height: 1, background: T.hairlineStrong, margin: '5px 0' }} />
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>1 stop · NRT</div>
        </div>
        <div style={{ minWidth: 90, textAlign: 'right' }}>
          <div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700, letterSpacing: '-0.025em' }}>₹54,820</div>
          <div style={{ marginTop: 2 }}><window.Tag kind="primary">Cheapest</window.Tag></div>
        </div>
        <StarButton starred />
      </div>
    </div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={6.5} eyebrow="Components" title="Star button" sub="Toggle a flight as a favorite. 32×32 hit area, 18px icon. Starred = primary fill — a status indicator, not a CTA. Sits inside FlightCard's actions slot." />

      <window.SubLabel>States</window.SubLabel>
      <div style={{ display: 'flex', gap: 22, marginBottom: 28 }}>
        <Demo name="unstarred" sub="default · ink-muted outline"><StarButton /></Demo>
        <Demo name="hover" sub="ink stroke · soft fill"><StarButton hover /></Demo>
        <Demo name="starred" sub="primary fill · primarySofter wash"><StarButton starred /></Demo>
      </div>

      <window.SubLabel>In context · sits beside price column</window.SubLabel>
      <div style={{ maxWidth: 720 }}>
        <InContextRow />
        <div style={{ marginTop: 12, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.6, maxWidth: 720 }}>
          The starred star and the orange "Track price" CTA never read as the same thing — the star is small and inside the row, the CTA is a wide rectangle below the list. One orange action per screen still holds.
        </div>
      </div>
    </window.Page>
  );
}

Object.assign(window, { Buttons, Inputs, ChipsToggles, Feedback, States, StarButton, StarButtonSpec });
