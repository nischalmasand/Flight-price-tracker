// App-specific components

function FlightCardSpec() {
  const T = window.T;
  const Row = ({ code, dep, arr, dur, stops, airline, price, tag, tagKind, accent }) => (
    <div style={{ background: accent ? T.cream : T.surface, border: `1px solid ${accent ? T.primarySoft : T.hairline}`, borderRadius: 6, padding: '12px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <window.AirlineMark code={code} size={32} />
        <div style={{ minWidth: 100 }}>
          <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>{dep}</div>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>{airline}</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center', padding: '0 6px' }}>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.05em' }}>{dur}</div>
          <div style={{ height: 1, background: T.hairlineStrong, margin: '5px 0', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '50%', top: -3, width: 6, height: 6, borderRadius: '50%', background: T.primary, transform: 'translateX(-50%)' }} />
          </div>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>{stops}</div>
        </div>
        <div style={{ minWidth: 70, textAlign: 'right' }}>
          <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>{arr}</div>
        </div>
        <div style={{ minWidth: 110, textAlign: 'right' }}>
          <div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700, letterSpacing: '-0.025em' }}>{price}</div>
          <div style={{ marginTop: 2 }}><window.Tag kind={tagKind}>{tag}</window.Tag></div>
        </div>
      </div>
    </div>
  );
  const Annot = ({ x, y, l }) => (
    <div style={{ position: 'absolute', left: x, top: y, fontFamily: T.mono, fontSize: 10, color: T.primary, fontWeight: 700, letterSpacing: '0.1em' }}>{l}</div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={11} eyebrow="App components" title="Flight result card" sub="The atom of the app. Optimized for scanning a list of 8+ at once. Times left, price right, verbal tag below price. Cheapest result gets a cream wash." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Variants</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Row({ code: '6E', dep: '07:25', arr: '09:55', dur: '2h 30m', stops: 'non-stop', airline: 'IndiGo', price: '₹4,820', tag: 'Cheapest', tagKind: 'primary', accent: true })}
            {Row({ code: 'AI', dep: '06:10', arr: '09:00', dur: '2h 50m', stops: '1 stop · HYD', airline: 'Air India', price: '₹6,140', tag: 'Going up', tagKind: 'warn' })}
            {Row({ code: 'UK', dep: '14:40', arr: '17:25', dur: '2h 45m', stops: 'non-stop', airline: 'Vistara', price: '₹5,560', tag: 'Typical', tagKind: 'neutral' })}
            {Row({ code: 'SG', dep: '19:20', arr: '22:10', dur: '2h 50m', stops: 'non-stop', airline: 'SpiceJet', price: '₹4,980', tag: 'Good deal', tagKind: 'good' })}
            {Row({ code: 'QP', dep: '21:50', arr: '00:35', dur: '2h 45m', stops: 'non-stop · +1', airline: 'Akasa', price: '₹5,210', tag: 'Typical', tagKind: 'neutral' })}
            {Row({ code: 'AI', dep: '11:05', arr: '14:25', dur: '3h 20m', stops: '1 stop · BOM', airline: 'Air India', price: '₹7,420', tag: 'Above avg', tagKind: 'bad' })}
          </div>
        </div>
        <div>
          <window.SubLabel>Anatomy</window.SubLabel>
          <div style={{ position: 'relative', background: T.bgAlt, borderRadius: 8, padding: 24 }}>
            <div style={{ background: T.cream, border: `1px solid ${T.primarySoft}`, borderRadius: 6, padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <window.AirlineMark code="6E" size={32} />
                <div style={{ minWidth: 70 }}>
                  <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>07:25</div>
                  <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>IndiGo</div>
                </div>
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>2h 30m</div>
                  <div style={{ height: 1, background: T.hairlineStrong, margin: '5px 0' }} />
                  <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>non-stop</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>09:55</div>
                </div>
                <div style={{ minWidth: 90, textAlign: 'right' }}>
                  <div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700 }}>₹4,820</div>
                  <div style={{ marginTop: 2 }}><window.Tag kind="primary">Cheapest</window.Tag></div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.5 }}>
              <div><span style={{ color: T.primary, fontWeight: 700 }}>·</span> Code block · 32px · airline IATA</div>
              <div><span style={{ color: T.primary, fontWeight: 700 }}>·</span> Times in mono · price-md weight 700</div>
              <div><span style={{ color: T.primary, fontWeight: 700 }}>·</span> Center column · duration & stops</div>
              <div><span style={{ color: T.primary, fontWeight: 700 }}>·</span> Price right-aligned · price-lg + Tag</div>
              <div><span style={{ color: T.primary, fontWeight: 700 }}>·</span> Cream fill = cheapest of session</div>
            </div>
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function ComparePanel() {
  const T = window.T;
  const Row = ({ src, price, badge, badgeKind, time, link }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', borderTop: `1px solid ${T.hairline}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 28, height: 28, borderRadius: 4, background: T.surfaceAlt, fontFamily: T.mono, fontSize: 10, fontWeight: 700, color: T.inkSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{src.slice(0, 2).toUpperCase()}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{src}</div>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>{time}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {badge && <window.Tag kind={badgeKind}>{badge}</window.Tag>}
        <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 16, letterSpacing: '-0.015em', minWidth: 70, textAlign: 'right' }}>{price}</div>
        {link && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>}
      </div>
    </div>
  );
  return (
    <window.Page>
      <window.ArtboardHeader n={12} eyebrow="App components" title="Price comparison panel" sub="Same flight, six sources, one price each. Cheapest gets the badge — every other row is plain. Tapping a row deep-links to the source." />
      <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, overflow: 'hidden', maxWidth: 760 }}>
        <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: T.surfaceAlt }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>IndiGo 6E · 07:25 → 09:55</div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>BLR → DEL · Tue 12 May · non-stop</div>
          </div>
          <div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted, letterSpacing: '0.1em' }}>6 SOURCES · UPDATED 2M AGO</div>
        </div>
        {Row({ src: 'Airline direct', price: '₹4,820', badge: 'Cheapest', badgeKind: 'primary', time: '2 min ago', link: true })}
        {Row({ src: 'MakeMyTrip', price: '₹4,899', time: '5 min ago', link: true })}
        {Row({ src: 'Cleartrip', price: '₹4,920', time: '4 min ago', link: true })}
        {Row({ src: 'Yatra', price: '₹5,010', time: '7 min ago', link: true })}
        {Row({ src: 'Ixigo', price: '₹5,060', time: '11 min ago', link: true })}
        {Row({ src: 'EaseMyTrip', price: '₹5,140', badge: '+6.6%', badgeKind: 'warn', time: '3 min ago', link: true })}
      </div>
      <div style={{ marginTop: 16, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.6, maxWidth: 760 }}>
        Sort: cheapest first by default. Optional toggle to "By recency". Each row taps out via OS browser; we never wrap or scrape the booking flow.
      </div>
    </window.Page>
  );
}

function PriceChart() {
  const T = window.T;
  return (
    <window.Page>
      <window.ArtboardHeader n={13} eyebrow="App components" title="Price chart & sparkline" sub="Two scales of the same idea. Sparkline lives inside cards; full chart appears in detail screens with axis labels and a today marker." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
        <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <div>
              <window.SubLabel>Price · last 30 days</window.SubLabel>
              <div style={{ fontFamily: T.mono, fontSize: 26, fontWeight: 700, letterSpacing: '-0.025em' }}>₹4,820</div>
              <div style={{ fontFamily: T.mono, fontSize: 11, color: T.good }}>↓ 17% from 30-day avg</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['7D', '30D', '90D', '1Y'].map((p, i) => (
                <div key={p} style={{ fontFamily: T.mono, fontSize: 11, fontWeight: 700, padding: '4px 9px', borderRadius: 4, background: i === 1 ? T.ink : 'transparent', color: i === 1 ? '#fff' : T.inkSoft }}>{p}</div>
              ))}
            </div>
          </div>
          <window.Sparkline data={[58,60,62,59,56,54,53,55,57,58,56,54,52,51,53,50,48,47,49,50,48,46,45,47,48,46,44,43,45,43]} color={T.primary} w={620} h={120} fillOpacity={0.10} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>
            <span>Mar 26</span><span>Apr 10</span><span>Apr 25 · today</span>
          </div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${T.hairline}`, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[['Lowest', '₹4,300', 'Apr 22'], ['Average', '₹5,580', '30 days'], ['Highest', '₹6,800', 'Mar 31']].map(([l, v, d]) => (
              <div key={l}>
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.12em' }}>{l.toUpperCase()}</div>
                <div style={{ fontFamily: T.mono, fontSize: 16, fontWeight: 700, marginTop: 2 }}>{v}</div>
                <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted }}>{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <window.SubLabel>Sparkline · in card</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 6, padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Sparkline data={[60,58,55,52,49,47,45,43]} color={T.good} w={120} h={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>₹4,820</div>
                <window.Tag kind="good">Good deal</window.Tag>
              </div>
            </div>
            <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 6, padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Sparkline data={[50,52,54,55,58,60,63,66]} color={T.warn} w={120} h={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>₹6,140</div>
                <window.Tag kind="warn">Going up</window.Tag>
              </div>
            </div>
            <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 6, padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Sparkline data={[55,55,56,55,56,55,56,55]} color={T.inkMuted} w={120} h={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>₹5,560</div>
                <window.Tag kind="neutral">Typical</window.Tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function AlertWatchlist() {
  const T = window.T;
  return (
    <window.Page>
      <window.ArtboardHeader n={14} eyebrow="App components" title="Price alert · watchlist" sub="Setting an alert is a slider + label. The watchlist row is a denser flight card with a live status." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Set alert · sheet</window.SubLabel>
          <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: 22, boxShadow: T.shLift }}>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.015em', marginBottom: 4 }}>Alert below</div>
            <div style={{ fontSize: 13, color: T.inkSoft, marginBottom: 18 }}>BLR → DEL · Tue 12 May</div>
            <div style={{ fontFamily: T.mono, fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em', textAlign: 'center', marginBottom: 4 }}>₹4,500</div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.good, textAlign: 'center', marginBottom: 18 }}>↓ ₹320 below current cheapest</div>
            <div style={{ height: 4, background: T.surfaceAlt, borderRadius: 999, position: 'relative', marginBottom: 8 }}>
              <div style={{ position: 'absolute', left: 0, width: '38%', height: '100%', background: T.primary, borderRadius: 999 }} />
              <div style={{ position: 'absolute', left: '38%', top: -8, width: 20, height: 20, background: T.primary, borderRadius: '50%', transform: 'translateX(-50%)', border: '3px solid #fff', boxShadow: T.shSoft }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, marginBottom: 18 }}>
              <span>₹3,000</span><span>30-day low</span><span>₹8,000</span>
            </div>
            <button style={{ width: '100%', fontFamily: T.font, fontSize: 14, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '14px 16px', cursor: 'pointer' }}>Set alert</button>
          </div>
        </div>

        <div>
          <window.SubLabel>Watchlist row</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { from: 'BLR → DEL', date: 'Tue 12 May', price: '₹4,820', alert: '< ₹4,500', tag: 'Good deal', kind: 'good', spark: [60,58,55,52,49,47,45,43] },
              { from: 'BOM → GOI', date: 'Sat 24 May', price: '₹3,210', alert: '< ₹3,000', tag: 'Typical', kind: 'neutral', spark: [33,32,33,32,33,32,33,32] },
              { from: 'DEL → SXR', date: 'Fri 06 Jun', price: '₹6,840', alert: '< ₹5,500', tag: 'Going up', kind: 'warn', spark: [55,57,60,62,64,66,67,68] },
            ].map((w, i) => (
              <div key={i} style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 6, padding: '14px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{w.from}</div>
                    <div style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>{w.date} · alert {w.alert}</div>
                  </div>
                  <window.Tag kind={w.kind}>{w.tag}</window.Tag>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <window.Sparkline data={w.spark} color={w.kind === 'good' ? T.good : w.kind === 'warn' ? T.warn : T.inkMuted} w={140} h={32} />
                  <div style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>{w.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </window.Page>
  );
}

function NavSpec() {
  const T = window.T;
  return (
    <window.Page>
      <window.ArtboardHeader n={15} eyebrow="App components" title="Navigation" sub="Bottom tab bar (4 destinations) + screen header (route or screen title, optional back/action)." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <window.SubLabel>Tab bar · 4 destinations</window.SubLabel>
          <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, overflow: 'hidden' }}>
            <window.TabBar active={1} />
          </div>
          <div style={{ marginTop: 14, fontFamily: T.mono, fontSize: 11, color: T.inkSoft, lineHeight: 1.6 }}>
            22px icon · 9.5px label · selected = primary, stroke 2.0 · safe-area inset preserved.
          </div>
        </div>

        <div>
          <window.SubLabel>Screen headers</window.SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: '14px 18px' }}>
              <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>WATCHING · 3</div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>Good morning, Aarav</div>
            </div>
            <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted }}>BLR → DEL · Tue 12 May</div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>52 flights</div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18v4l-7 8v4l-4-2v-2L3 9z" /></svg>
            </div>
          </div>
        </div>
      </div>
    </window.Page>
  );
}

Object.assign(window, { FlightCardSpec, ComparePanel, PriceChart, AlertWatchlist, NavSpec });
