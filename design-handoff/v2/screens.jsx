// Sample app screens — full mobile flow

function ScreenSearch() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 22px 14px' }}>
        <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>SEARCH</div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.05 }}>Where to,<br />Aarav?</div>
      </div>
      <div style={{ padding: '0 22px', flex: 1, overflow: 'hidden' }}>
        <div style={{ display: 'inline-flex', background: T.surfaceAlt, padding: 3, borderRadius: 6, marginBottom: 14 }}>
          {['One way', 'Round trip'].map((l, i) => (
            <div key={l} style={{ padding: '6px 12px', fontSize: 11.5, fontWeight: 700, borderRadius: 4, background: i === 0 ? T.surface : 'transparent', color: i === 0 ? T.ink : T.inkSoft }}>{l}</div>
          ))}
        </div>
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '12px 14px', borderBottom: `1px solid ${T.hairline}`, position: 'relative' }}>
            <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 2 }}>FROM</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Bengaluru <span style={{ fontFamily: T.mono, color: T.inkMuted, fontWeight: 500 }}>· BLR</span></div>
          </div>
          <div style={{ position: 'absolute', right: 32, marginTop: -16, width: 28, height: 28, background: T.surface, border: `1px solid ${T.border}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4v12M3 12l4 4 4-4M17 20V8M21 12l-4-4-4 4" /></svg>
          </div>
          <div style={{ padding: '12px 14px' }}>
            <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 2 }}>TO</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Delhi <span style={{ fontFamily: T.mono, color: T.inkMuted, fontWeight: 500 }}>· DEL</span></div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 2 }}>DEPART</div>
            <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>Tue 12 May</div>
          </div>
          <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 2 }}>RETURN</div>
            <div style={{ fontFamily: T.mono, fontSize: 14, color: T.inkMuted }}>One way</div>
          </div>
        </div>
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: '12px 14px', marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 2 }}>PASSENGERS</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>1 adult · Economy</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l7 7 7-7" /></svg>
        </div>

        <div style={{ marginTop: 24 }}>
          <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 8 }}>RECENT</div>
          {[
            ['BLR → BOM', 'Apr 28', '₹3,420'],
            ['BLR → GOI', 'May 03', '₹4,180'],
          ].map(([r, d, p]) => (
            <div key={r} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: `1px solid ${T.hairline}` }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{r}</div>
                <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>{d}</div>
              </div>
              <div style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 700, color: T.inkSoft }}>{p}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '14px 22px 0' }}>
        <button style={{ width: '100%', fontFamily: T.font, fontSize: 15, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 8, padding: '15px 22px', cursor: 'pointer' }}>Search flights</button>
      </div>
      <window.TabBar active={0} />
    </window.Phone>
  );
}

function ScreenResults() {
  const T = window.T;
  const Row = ({ code, dep, arr, dur, stops, airline, price, tag, kind, accent }) => (
    <div style={{ background: accent ? T.cream : T.surface, border: `1px solid ${accent ? T.primarySoft : T.hairline}`, borderRadius: 8, padding: '11px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <window.AirlineMark code={code} size={26} />
        <div style={{ minWidth: 56 }}>
          <div style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 700 }}>{dep}</div>
          <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted }}>{airline}</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted }}>{dur}</div>
          <div style={{ height: 1, background: T.hairlineStrong, margin: '4px 4px' }} />
          <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted }}>{stops}</div>
        </div>
        <div style={{ minWidth: 50, textAlign: 'right' }}>
          <div style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 700 }}>{arr}</div>
        </div>
        <div style={{ minWidth: 70, textAlign: 'right' }}>
          <div style={{ fontFamily: T.mono, fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em' }}>{price}</div>
          <div style={{ marginTop: 2 }}><window.Tag kind={kind}>{tag}</window.Tag></div>
        </div>
      </div>
    </div>
  );
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 18px 12px', borderBottom: `1px solid ${T.hairline}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em' }}>BLR → DEL · TUE 12 MAY</div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>52 flights · ₹4,820 +</div>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 6, background: T.surface, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18v4l-7 8v4l-4-2v-2L3 9z" /></svg>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 5, overflow: 'hidden' }}>
          {[{l: 'Cheapest', on: true}, {l: 'Non-stop'}, {l: 'Morning'}, {l: '< ₹6k'}].map(c => (
            <div key={c.l} style={{ fontSize: 11.5, fontWeight: 700, padding: '5px 10px', borderRadius: 5, background: c.on ? T.ink : T.surface, color: c.on ? '#fff' : T.ink, border: c.on ? 'none' : `1px solid ${T.border}`, whiteSpace: 'nowrap' }}>{c.l}</div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {Row({ code: '6E', dep: '07:25', arr: '09:55', dur: '2h 30m', stops: 'non-stop', airline: 'IndiGo', price: '₹4,820', tag: 'Cheapest', kind: 'primary', accent: true })}
        {Row({ code: 'SG', dep: '19:20', arr: '22:10', dur: '2h 50m', stops: 'non-stop', airline: 'SpiceJet', price: '₹4,980', tag: 'Good deal', kind: 'good' })}
        {Row({ code: 'QP', dep: '21:50', arr: '00:35', dur: '2h 45m', stops: 'non-stop', airline: 'Akasa', price: '₹5,210', tag: 'Typical', kind: 'neutral' })}
        {Row({ code: 'UK', dep: '14:40', arr: '17:25', dur: '2h 45m', stops: 'non-stop', airline: 'Vistara', price: '₹5,560', tag: 'Typical', kind: 'neutral' })}
        {Row({ code: 'AI', dep: '06:10', arr: '09:00', dur: '2h 50m', stops: '1 stop', airline: 'Air India', price: '₹6,140', tag: 'Going up', kind: 'warn' })}
      </div>
      <window.TabBar active={0} />
    </window.Phone>
  );
}

function ScreenDetail() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 18px 12px', borderBottom: `1px solid ${T.hairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        <div style={{ flex: 1, fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>FLIGHT DETAIL</div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14" /></svg>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <window.AirlineMark code="6E" size={28} />
          <div style={{ fontWeight: 700 }}>IndiGo · 6E 2A41</div>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4 }}>BLR → DEL</div>
        <div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted, marginBottom: 14 }}>TUE 12 MAY · 07:25 → 09:55 · 2h 30m</div>

        <div style={{ background: T.cream, border: `1px solid ${T.primarySoft}`, borderRadius: 8, padding: 14, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <div style={{ fontFamily: T.mono, fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em' }}>₹4,820</div>
            <window.Tag kind="primary">Cheapest</window.Tag>
          </div>
          <div style={{ fontFamily: T.mono, fontSize: 11, color: T.good, marginBottom: 10 }}>↓ 17% from 30-day average</div>
          <window.Sparkline data={[60,58,55,52,49,47,45,43,46,48,45,43]} color={T.primary} w={310} h={48} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted }}>
            <span>30 days ago</span><span>today</span>
          </div>
        </div>

        <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 8 }}>6 SOURCES</div>
        <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, overflow: 'hidden' }}>
          {[
            ['Airline direct', '₹4,820', 'primary', 'Cheapest'],
            ['MakeMyTrip', '₹4,899'],
            ['Cleartrip', '₹4,920'],
            ['Yatra', '₹5,010'],
          ].map(([s, p, k, b], i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', borderTop: i === 0 ? 'none' : `1px solid ${T.hairline}` }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{s}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {b && <window.Tag kind={k}>{b}</window.Tag>}
                <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>{p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '14px 18px', borderTop: `1px solid ${T.hairline}`, display: 'flex', gap: 8 }}>
        <button style={{ flex: 1, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.surface, color: T.ink, border: `1px solid ${T.border}`, borderRadius: 6, padding: '13px 14px' }}>Set alert</button>
        <button style={{ flex: 1.4, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '13px 14px' }}>Book on IndiGo</button>
      </div>
    </window.Phone>
  );
}

function ScreenWatching() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 22px 14px' }}>
        <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>WATCHING · 3</div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Two prices dropped today.</div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { from: 'BLR → DEL', date: 'Tue 12 May', price: '₹4,820', alert: '< ₹4,500', tag: 'Good deal', kind: 'good', spark: [60,58,55,52,49,47,45,43], change: '↓ ₹220 today' },
          { from: 'BOM → GOI', date: 'Sat 24 May', price: '₹3,210', alert: '< ₹3,000', tag: 'Typical', kind: 'neutral', spark: [33,32,33,32,33,32,33,32], change: 'unchanged' },
          { from: 'DEL → SXR', date: 'Fri 06 Jun', price: '₹6,840', alert: '< ₹5,500', tag: 'Going up', kind: 'warn', spark: [55,57,60,62,64,66,67,68], change: '↑ ₹180 today' },
        ].map((w, i) => (
          <div key={i} style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: '12px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{w.from}</div>
                <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>{w.date} · alert {w.alert}</div>
              </div>
              <window.Tag kind={w.kind}>{w.tag}</window.Tag>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>{w.price}</div>
                <div style={{ fontFamily: T.mono, fontSize: 10.5, color: w.kind === 'good' ? T.good : w.kind === 'warn' ? T.warn : T.inkMuted }}>{w.change}</div>
              </div>
              <window.Sparkline data={w.spark} color={w.kind === 'good' ? T.good : w.kind === 'warn' ? T.warn : T.inkMuted} w={120} h={32} />
            </div>
          </div>
        ))}
        <button style={{ marginTop: 6, fontFamily: T.font, fontSize: 13, fontWeight: 700, background: T.surface, color: T.ink, border: `1px dashed ${T.border}`, borderRadius: 6, padding: '13px 14px' }}>+ Track another route</button>
      </div>
      <window.TabBar active={1} />
    </window.Phone>
  );
}

function ScreenLogin() {
  const T = window.T;
  // Renders two phone variants side by side in a single artboard:
  // Default (empty) and Error (filled "wrongpassword" + bad border + helper).
  const Variant = ({ label, error, value }) => (
    <window.Phone>
      <window.StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '36px 26px 24px' }}>
        {/* Lockup — top third, left-aligned to match ScreenSearch hierarchy */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
            <div style={{ width: 28, height: 28, background: T.primary, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18l4-6 4 4 5-7 5 7" /></svg>
            </div>
            <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: '-0.02em' }}>JapTrack</div>
          </div>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 8 }}>PRIVATE BUILD</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 8 }}>
            Japan flights,<br />watched.
          </div>
          <div style={{ fontSize: 13.5, color: T.inkSoft, lineHeight: 1.5 }}>
            Enter the shared password to open the tracker.
          </div>
        </div>

        {/* Form — vertical stack, no card outline (matches ScreenSearch's plain stack) */}
        <div style={{ marginTop: 36 }}>
          <div style={{ fontFamily: T.mono, fontSize: 9.5, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 6 }}>PASSWORD</div>
          <div style={{
            background: T.surface,
            border: `${error ? 2 : 1}px solid ${error ? T.bad : T.border}`,
            borderRadius: 10,
            padding: error ? '13px 13px' : '14px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            <div style={{ flex: 1, fontFamily: T.mono, fontSize: 15, fontWeight: 600, color: value ? T.ink : T.inkMuted, letterSpacing: value ? '0.2em' : 'normal' }}>
              {value ? '••••••••••••' : 'enter password'}
            </div>
            {!value && <span style={{ background: T.primary, width: 1.5, height: 18, display: 'inline-block' }} />}
          </div>
          {error && (
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.bad, marginTop: 8, lineHeight: 1.4 }}>
              That password didn't work. Try again.
            </div>
          )}
        </div>

        {/* Primary CTA — full-width, lone orange action */}
        <button style={{
          marginTop: 14,
          width: '100%',
          fontFamily: T.font,
          fontSize: 15,
          fontWeight: 700,
          background: T.primary,
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          padding: '15px 22px',
          cursor: 'pointer',
        }}>Unlock</button>

        <div style={{ flex: 1 }} />

        {/* Footer — what is this build */}
        <div style={{ textAlign: 'center', fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.08em' }}>
          v1 · single-user build
        </div>
      </div>

      {/* Variant label sits below the phone shell, in the artboard gutter */}
      <div style={{ position: 'absolute', bottom: -22, left: 0, right: 0, textAlign: 'center', fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700 }}>{label}</div>
    </window.Phone>
  );

  return (
    <div style={{ width: '100%', height: '100%', background: T.bg, padding: 24, fontFamily: T.font, color: T.ink, display: 'flex', gap: 28, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 360, height: 800 }}>
        <Variant label="Default" />
      </div>
      <div style={{ position: 'relative', width: 360, height: 800 }}>
        <Variant label="Error · wrongpassword" error value="wrongpassword" />
      </div>
    </div>
  );
}

Object.assign(window, { ScreenSearch, ScreenResults, ScreenDetail, ScreenWatching, ScreenLogin });
