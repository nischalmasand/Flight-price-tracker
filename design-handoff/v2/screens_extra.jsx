// Additional screens — onboarding, filters, alert-fired, settings, empty

function ScreenOnboarding() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px 22px', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
            <div style={{ width: 28, height: 28, background: T.primary, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18l4-6 4 4 5-7 5 7" /></svg>
            </div>
            <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: '-0.02em' }}>JapTrack</div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 14 }}>
            We watch the price.<br />You book when it's right.
          </div>
          <div style={{ fontSize: 14, color: T.inkSoft, lineHeight: 1.5, marginBottom: 28 }}>
            Tracks 6 sources every 4 hours. No accounts to fly with, no commission, no upsell.
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
            {[
              { n: '01', t: 'Search any route', s: 'Domestic India to start. Pick a date, see live prices.' },
              { n: '02', t: 'Tap "Track price"', s: 'We compare 6 sources and remember your route.' },
              { n: '03', t: 'Get alerted when it drops', s: 'Set a target. We push when prices cross it.' },
            ].map(s => (
              <div key={s.n} style={{ display: 'grid', gridTemplateColumns: '32px 1fr', gap: 12 }}>
                <div style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 700, color: T.primary }}>{s.n}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{s.t}</div>
                  <div style={{ fontSize: 12.5, color: T.inkSoft, lineHeight: 1.5 }}>{s.s}</div>
                </div>
              </div>
            ))}
          </div>
          <button style={{ width: '100%', fontFamily: T.font, fontSize: 15, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 8, padding: '15px 22px' }}>Start tracking</button>
          <div style={{ textAlign: 'center', marginTop: 12, fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>No sign up. Notifications later.</div>
        </div>
      </div>
    </window.Phone>
  );
}

function ScreenFilters() {
  const T = window.T;
  const Section = ({ title, children }) => (
    <div style={{ padding: '16px 18px', borderBottom: `1px solid ${T.hairline}` }}>
      <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 18px 12px', borderBottom: `1px solid ${T.hairline}`, display: 'flex', alignItems: 'center', gap: 12 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M6 18L18 6" /></svg>
        <div style={{ fontSize: 16, fontWeight: 800, flex: 1 }}>Filters</div>
        <div style={{ fontFamily: T.mono, fontSize: 11.5, fontWeight: 700, color: T.primary, textDecoration: 'underline' }}>Reset</div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <Section title="STOPS">
          <div style={{ display: 'flex', gap: 6 }}>
            {[{ l: 'Any' }, { l: 'Non-stop', on: true }, { l: '1 stop' }].map(c => (
              <div key={c.l} style={{ flex: 1, fontSize: 12.5, fontWeight: 700, padding: '9px 10px', borderRadius: 5, background: c.on ? T.ink : T.surface, color: c.on ? '#fff' : T.ink, border: c.on ? 'none' : `1px solid ${T.border}`, textAlign: 'center' }}>{c.l}</div>
            ))}
          </div>
        </Section>

        <Section title="DEPARTURE TIME">
          <div style={{ display: 'flex', gap: 6 }}>
            {[{ l: 'Early', s: '< 8a', on: true }, { l: 'Morning', s: '8-12' }, { l: 'After', s: '> 12' }].map(c => (
              <div key={c.l} style={{ flex: 1, fontSize: 12, fontWeight: 700, padding: '8px 8px', borderRadius: 5, background: c.on ? T.ink : T.surface, color: c.on ? '#fff' : T.ink, border: c.on ? 'none' : `1px solid ${T.border}`, textAlign: 'center' }}>
                {c.l}<div style={{ fontFamily: T.mono, fontSize: 9.5, fontWeight: 500, color: c.on ? '#cbc4b8' : T.inkMuted, marginTop: 1 }}>{c.s}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="MAX PRICE">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, alignItems: 'baseline' }}>
            <span style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>Below</span>
            <span style={{ fontFamily: T.mono, fontSize: 18, fontWeight: 700 }}>₹6,000</span>
          </div>
          <div style={{ height: 4, background: T.surfaceAlt, borderRadius: 999, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, width: '60%', height: '100%', background: T.primary, borderRadius: 999 }} />
            <div style={{ position: 'absolute', left: '60%', top: -8, width: 20, height: 20, background: T.primary, borderRadius: '50%', transform: 'translateX(-50%)', border: '3px solid #fff', boxShadow: T.shSoft }} />
          </div>
        </Section>

        <Section title="AIRLINES · 5 OF 6">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[['IndiGo', true], ['Air India', true], ['Vistara', true], ['SpiceJet', true], ['Akasa', true], ['Alliance Air', false]].map(([n, on]) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: 3, background: on ? T.primary : T.surface, border: `1px solid ${on ? T.primary : T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {on && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>}
                </div>
                <span style={{ fontSize: 13.5 }}>{n}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
      <div style={{ padding: '12px 18px', borderTop: `1px solid ${T.hairline}` }}>
        <button style={{ width: '100%', fontFamily: T.font, fontSize: 14, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '14px 16px' }}>Show 38 flights</button>
      </div>
    </window.Phone>
  );
}

function ScreenAlertFired() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 18px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        <div style={{ flex: 1, fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>PRICE ALERT</div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: 18 }}>
        <div style={{ background: T.cream, border: `1px solid ${T.primarySoft}`, borderRadius: 10, padding: 22, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <window.Tag kind="primary">Hit alert</window.Tag>
            <span style={{ fontFamily: T.mono, fontSize: 11, color: T.inkMuted }}>4 minutes ago</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4, lineHeight: 1.15 }}>
            BLR → DEL just dropped<br />below ₹4,500.
          </div>
          <div style={{ fontFamily: T.mono, fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em', marginTop: 14 }}>₹4,380</div>
          <div style={{ fontFamily: T.mono, fontSize: 11.5, color: T.good, marginTop: 2 }}>↓ ₹440 from yesterday · 21% below 30-day avg</div>
        </div>

        <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 8, overflow: 'hidden', marginBottom: 16 }}>
          <div style={{ padding: '12px 14px', background: T.surfaceAlt, fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em' }}>CHEAPEST OF 6 SOURCES</div>
          {[
            ['Airline direct', '₹4,380', true],
            ['MakeMyTrip', '₹4,420'],
            ['Cleartrip', '₹4,490'],
          ].map(([s, p, best], i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderTop: `1px solid ${T.hairline}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{s}</div>
                {best && <window.Tag kind="primary">Best</window.Tag>}
              </div>
              <div style={{ fontFamily: T.mono, fontSize: 14, fontWeight: 700 }}>{p}</div>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: T.mono, fontSize: 11, color: T.warn, lineHeight: 1.5 }}>
          ⚠ Prices change fast at this level. Average drop window is 2–6 hours.
        </div>
      </div>
      <div style={{ padding: '14px 18px', borderTop: `1px solid ${T.hairline}`, display: 'flex', gap: 8 }}>
        <button style={{ flex: 1, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.surface, color: T.ink, border: `1px solid ${T.border}`, borderRadius: 6, padding: '13px 14px' }}>Snooze 24h</button>
        <button style={{ flex: 1.4, fontFamily: T.font, fontSize: 13.5, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '13px 14px' }}>Book on IndiGo</button>
      </div>
    </window.Phone>
  );
}

function ScreenSettings() {
  const T = window.T;
  const Row = ({ icon, title, sub, right, danger }) => (
    <div style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderTop: `1px solid ${T.hairline}`, gap: 14 }}>
      <div style={{ width: 32, height: 32, borderRadius: 6, background: danger ? T.badSoft : T.surfaceAlt, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={danger ? T.bad : T.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 13.5, color: danger ? T.bad : T.ink }}>{title}</div>
        {sub && <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, marginTop: 1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
  const Toggle = ({ on }) => (
    <div style={{ width: 38, height: 22, background: on ? T.primary : T.surfaceAlt, border: on ? 'none' : `1px solid ${T.border}`, borderRadius: 4, position: 'relative' }}>
      <div style={{ position: 'absolute', top: on ? 2 : 1, left: on ? 18 : 1, width: 18, height: 18, background: '#fff', borderRadius: 2, border: on ? 'none' : `1px solid ${T.border}` }} />
    </div>
  );
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 22px 14px' }}>
        <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>SETTINGS</div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>You</div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <div style={{ padding: '8px 22px 0' }}>
          <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 4 }}>NOTIFICATIONS</div>
        </div>
        <Row icon="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" title="Push alerts" sub="when prices drop below target" right={<Toggle on />} />
        <Row icon="M3 8l9 6 9-6M3 8v10h18V8M3 8l9-5 9 5" title="Email digest" sub="weekly · sunday morning" right={<Toggle on />} />
        <Row icon="M12 3v9l6 3" title="Quiet hours" sub="22:00 → 07:00" right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>} />

        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 4 }}>TRACKING</div>
        </div>
        <Row icon="M3 12h18M3 6h18M3 18h12" title="Refresh frequency" sub="every 4 hours · default" right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>} />
        <Row icon="M3 5h18v4l-7 8v4l-4-2v-2L3 9z" title="Default cabin" sub="economy" right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>} />
        <Row icon="M2 12h20M14 4l8 8-8 8" title="Sources" sub="6 active · 1 paused" right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.inkMuted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>} />

        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ fontFamily: T.mono, fontSize: 10, color: T.inkMuted, letterSpacing: '0.14em', marginBottom: 4 }}>DATA</div>
        </div>
        <Row icon="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6l1 14h12l1-14" title="Clear all watched routes" danger />
      </div>
      <window.TabBar active={3} />
    </window.Phone>
  );
}

function ScreenEmpty() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      <div style={{ padding: '8px 22px 14px' }}>
        <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>WATCHING · 0</div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Nothing tracked yet.</div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px', textAlign: 'center' }}>
        <div style={{ width: 88, height: 88, borderRadius: 12, background: T.cream, border: `1px solid ${T.primarySoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={T.primary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18l4-6 4 4 5-7 5 7" /></svg>
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Watch your first route</div>
        <div style={{ fontSize: 13.5, color: T.inkSoft, lineHeight: 1.55, marginBottom: 24 }}>
          Search a flight and tap "Track price". We'll watch 6 sources every 4 hours and alert you when the price drops.
        </div>
        <button style={{ fontFamily: T.font, fontSize: 14, fontWeight: 700, background: T.primary, color: '#fff', border: 'none', borderRadius: 6, padding: '13px 22px' }}>Search flights</button>
      </div>
      <window.TabBar active={1} />
    </window.Phone>
  );
}

function ScreenOffers() {
  const T = window.T;
  return (
    <window.Phone>
      <window.StatusBar />
      {/* Header — eyebrow + title, matches ScreenWatching rhythm */}
      <div style={{ padding: '8px 22px 14px' }}>
        <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.inkMuted, letterSpacing: '0.14em' }}>OFFERS · 47</div>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Latest deals</div>
      </div>

      {/* Filter — sticky-ish, sits below header */}
      <div style={{ padding: '0 22px 12px', borderBottom: `1px solid ${T.hairline}` }}>
        <window.OffersFilter active="all" />
      </div>

      {/* Rows */}
      <div style={{ flex: 1, overflow: 'hidden', padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 7 }}>
        <window.OfferRow
          sourceType="reddit"
          source="r/IndianFlightDeals"
          title="ANA error fare BLR → HND ₹38k all-in (May–Jun)"
          summary="Mods confirmed booked. Window is closing — most are reporting it'll get pulled within 24h."
          tags={['japan', 'deal']}
          time="2h ago"
          relevant
        />
        <window.OfferRow
          sourceType="nitter"
          source="@SecretFlying via Nitter"
          title="Mistake: Singapore Airlines BLR→NRT ₹29,400"
          tags={['japan', 'blr', 'deal']}
          time="6h ago"
          relevant
        />
        <window.OfferRow
          sourceType="airline"
          source="Air India newsroom"
          title="Direct BOM–DEL premium economy launches May 15"
          summary="Inaugural fare ₹14,900 one-way."
          tags={['deal']}
          time="11h ago"
        />
        <window.OfferRow
          sourceType="aviation"
          source="Live From a Lounge"
          title="JAL is quietly testing a BLR–NRT codeshare with Vistara"
          tags={['japan']}
          time="14h ago"
        />
        <window.OfferRow
          sourceType="news"
          source="The Hindu Travel"
          title="India–Japan bilateral expands: 14 new weekly slots, BLR among priority airports"
          tags={['japan', 'blr', 'deal']}
          time="1d ago"
          relevant
        />
        <window.OfferRow
          sourceType="reddit"
          source="r/Flights"
          title="LH Q2 sale — Europe long-haul from BLR/BOM, fares from ₹52k"
          tags={['deal']}
          time="2d ago"
        />
      </div>
      <window.TabBar active={2} />
    </window.Phone>
  );
}

Object.assign(window, { ScreenOnboarding, ScreenFilters, ScreenAlertFired, ScreenSettings, ScreenEmpty, ScreenOffers });
