'use client';

import { useState } from 'react';
import Button from '@/components/Button';
import Tag from '@/components/Tag';
import Card from '@/components/Card';
import AirlineMark from '@/components/AirlineMark';
import Field, { FieldLabel } from '@/components/Field';
import Sparkline from '@/components/Sparkline';
import SegmentedControl from '@/components/SegmentedControl';
import Stepper from '@/components/Stepper';
import Slider from '@/components/Slider';
import TabBar, { type TabKey } from '@/components/TabBar';
import FlightCard from '@/components/FlightCard';
import WatchlistRow from '@/components/WatchlistRow';
import PriceChart, { type PriceRange } from '@/components/PriceChart';
import ComparePanel from '@/components/ComparePanel';
import { ScreenHeaderL1, ScreenHeaderL2 } from '@/components/ScreenHeader';
import { fmtInr } from '@/lib/format';

const SAMPLE_TREND = [
  42100, 41800, 39200, 38400, 41600, 39800,
  38100, 36400, 37200, 35900, 34800, 35100,
];
const PRICE_30D = [
  58, 60, 62, 59, 56, 54, 53, 55, 57, 58, 56, 54, 52, 51, 53,
  50, 48, 47, 49, 50, 48, 46, 45, 47, 48, 46, 44, 43, 45, 43,
];

function FilterIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-ink"
      aria-hidden="true"
    >
      <path d="M3 5h18v4l-7 8v4l-4-2v-2L3 9z" />
    </svg>
  );
}

export default function Showcase() {
  const [trip, setTrip] = useState<'one_way' | 'round_trip' | 'multi'>('round_trip');
  const [pax, setPax] = useState(1);
  const [budget, setBudget] = useState(45000);
  const [tab, setTab] = useState<TabKey>('watching');
  const [range, setRange] = useState<PriceRange>('30D');

  return (
    <main className="min-h-dvh pb-24">
      <header className="px-6 pt-10 pb-6 max-w-2xl mx-auto">
        <p className="label-eyebrow mb-2">
          <span className="text-primary mr-2">04</span>JapTrack DS · showcase
        </p>
        <h1
          className="text-3xl font-extrabold text-ink"
          style={{ letterSpacing: '-0.025em' }}
        >
          JapTrack
        </h1>
        <p className="text-ink-soft text-sm mt-1">
          10 primitives + 5 app components ported. Phase 4c assembles real screens.
        </p>
      </header>

      <div className="px-6 max-w-2xl mx-auto space-y-4">
        {/* ── Primitives ───────────────────────────────────────── */}
        <p className="label-eyebrow pt-4">Primitives</p>

        <Card>
          <p className="label-mono mb-3">Buttons · 5 variants</p>
          <div className="flex gap-2 flex-wrap mb-3">
            <Button>Track price</Button>
            <Button variant="secondary">Compare 6 sites</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="inverted">Set alert</Button>
            <Button variant="destructive">Stop tracking</Button>
          </div>
          <p className="label-mono mb-2 mt-4">3 sizes · states</p>
          <div className="flex gap-2 flex-wrap items-center mb-3">
            <Button size="sm">Search</Button>
            <Button size="md">Search flights</Button>
            <Button size="lg">Search flights</Button>
          </div>
          <div className="flex gap-2 flex-wrap items-center">
            <Button loading>Tracking…</Button>
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
          </div>
        </Card>

        <Card>
          <p className="label-mono mb-3">Tags · 7 kinds</p>
          <div className="flex gap-2 flex-wrap">
            <Tag>Neutral</Tag>
            <Tag kind="good">Good deal</Tag>
            <Tag kind="warn">Above avg</Tag>
            <Tag kind="bad">Stop tracking</Tag>
            <Tag kind="primary">Cheapest</Tag>
            <Tag kind="info">FYI</Tag>
            <Tag kind="inverse">Active</Tag>
          </div>
        </Card>

        <Card>
          <p className="label-mono mb-3">Airline marks</p>
          <div className="flex gap-3 items-center">
            <AirlineMark code="6E" />
            <AirlineMark code="AI" />
            <AirlineMark code="SQ" />
            <AirlineMark code="NH" />
            <AirlineMark code="JL" />
            <AirlineMark code="CX" size={44} />
          </div>
        </Card>

        <Card>
          <p className="label-mono mb-3">Fields</p>
          <div className="space-y-3">
            <div>
              <FieldLabel>From</FieldLabel>
              <Field>
                <div className="text-ink font-semibold" style={{ fontSize: 15 }}>
                  Bengaluru
                </div>
                <div className="font-mono text-ink-muted" style={{ fontSize: 11 }}>
                  BLR · Kempegowda Intl.
                </div>
              </Field>
            </div>
            <div>
              <FieldLabel>To</FieldLabel>
              <Field>
                <input
                  className="input-bare"
                  placeholder="Tokyo, Osaka, Sapporo…"
                />
              </Field>
            </div>
            <div>
              <FieldLabel>To · error</FieldLabel>
              <Field error>
                <input className="input-bare" defaultValue="Delli" />
              </Field>
              <p className="font-mono text-bad mt-1.5" style={{ fontSize: 11 }}>
                No airport matches “Delli”. Did you mean Delhi?
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="label-mono mb-3">Segmented · stepper · slider</p>
          <SegmentedControl
            value={trip}
            onChange={setTrip}
            options={[
              { value: 'one_way', label: 'One way' },
              { value: 'round_trip', label: 'Round trip' },
              { value: 'multi', label: 'Multi-city' },
            ]}
          />
          <div className="mt-4">
            <Stepper value={pax} onChange={setPax} label="Adults" />
          </div>
        </Card>

        <Card padded={false}>
          <Slider
            value={budget}
            onChange={setBudget}
            min={20000}
            max={80000}
            step={500}
            label="Alert below"
            formatValue={fmtInr}
          />
        </Card>

        {/* ── App components ───────────────────────────────────── */}
        <p className="label-eyebrow pt-6">App components</p>

        <ScreenHeaderL1 eyebrow="WATCHING · 3" title="Good morning, Aarav" />
        <ScreenHeaderL2
          meta="BLR → NRT · Tue 12 May"
          title="52 flights"
          onBack={() => {}}
          action={
            <button
              type="button"
              aria-label="Filter"
              className="text-ink hover:text-primary transition-colors"
            >
              <FilterIcon />
            </button>
          }
        />

        <Card padded={false} className="overflow-hidden" style={{ padding: 14 }}>
          <p className="label-mono mb-3">Flight results · 6 rows</p>
          <div className="flex flex-col gap-2">
            <FlightCard
              airlineCode="6E"
              airlineName="IndiGo"
              departTime="07:25"
              arriveTime="09:55"
              duration="2h 30m"
              stops="non-stop"
              price="₹4,820"
              tag="Cheapest"
              tagKind="primary"
              accent
            />
            <FlightCard
              airlineCode="AI"
              airlineName="Air India"
              departTime="06:10"
              arriveTime="09:00"
              duration="2h 50m"
              stops="1 stop · HYD"
              price="₹6,140"
              tag="Going up"
              tagKind="warn"
            />
            <FlightCard
              airlineCode="UK"
              airlineName="Vistara"
              departTime="14:40"
              arriveTime="17:25"
              duration="2h 45m"
              stops="non-stop"
              price="₹5,560"
              tag="Typical"
              tagKind="neutral"
            />
            <FlightCard
              airlineCode="SG"
              airlineName="SpiceJet"
              departTime="19:20"
              arriveTime="22:10"
              duration="2h 50m"
              stops="non-stop"
              price="₹4,980"
              tag="Good deal"
              tagKind="good"
            />
            <FlightCard
              airlineCode="QP"
              airlineName="Akasa"
              departTime="21:50"
              arriveTime="00:35"
              duration="2h 45m"
              stops="non-stop · +1"
              price="₹5,210"
              tag="Typical"
              tagKind="neutral"
            />
            <FlightCard
              airlineCode="AI"
              airlineName="Air India"
              departTime="11:05"
              arriveTime="14:25"
              duration="3h 20m"
              stops="1 stop · BOM"
              price="₹7,420"
              tag="Above avg"
              tagKind="bad"
            />
          </div>
        </Card>

        <Card padded={false} style={{ padding: 14 }}>
          <p className="label-mono mb-3">Watchlist rows · 3</p>
          <div className="flex flex-col gap-2">
            <WatchlistRow
              route="BLR → DEL"
              date="Tue 12 May"
              alert="< ₹4,500"
              price="₹4,820"
              tag="Good deal"
              tagKind="good"
              trend={[60, 58, 55, 52, 49, 47, 45, 43]}
            />
            <WatchlistRow
              route="BOM → GOI"
              date="Sat 24 May"
              alert="< ₹3,000"
              price="₹3,210"
              tag="Typical"
              tagKind="neutral"
              trend={[33, 32, 33, 32, 33, 32, 33, 32]}
            />
            <WatchlistRow
              route="DEL → SXR"
              date="Fri 06 Jun"
              alert="< ₹5,500"
              price="₹6,840"
              tag="Going up"
              tagKind="warn"
              trend={[55, 57, 60, 62, 64, 66, 67, 68]}
            />
          </div>
        </Card>

        <PriceChart
          data={PRICE_30D}
          current="₹4,820"
          delta="↓ 17% from 30-day avg"
          deltaTone="good"
          range={range}
          onRangeChange={setRange}
          startLabel="Mar 26"
          midLabel="Apr 10"
          endLabel="Apr 25 · today"
          stats={[
            { label: 'Lowest', value: '₹4,300', meta: 'Apr 22' },
            { label: 'Average', value: '₹5,580', meta: '30 days' },
            { label: 'Highest', value: '₹6,800', meta: 'Mar 31' },
          ]}
        />

        <ComparePanel
          flightTitle="IndiGo 6E · 07:25 → 09:55"
          flightMeta="BLR → DEL · Tue 12 May · non-stop"
          updatedLabel="6 SOURCES · UPDATED 2M AGO"
          rows={[
            { source: 'Airline direct', price: '₹4,820', badge: 'Cheapest', badgeKind: 'primary', time: '2 min ago', url: 'https://example.com' },
            { source: 'MakeMyTrip', price: '₹4,899', time: '5 min ago', url: 'https://makemytrip.com' },
            { source: 'Cleartrip', price: '₹4,920', time: '4 min ago', url: 'https://cleartrip.com' },
            { source: 'Yatra', price: '₹5,010', time: '7 min ago', url: 'https://yatra.com' },
            { source: 'Ixigo', price: '₹5,060', time: '11 min ago', url: 'https://ixigo.com' },
            { source: 'EaseMyTrip', price: '₹5,140', badge: '+6.6%', badgeKind: 'warn', time: '3 min ago', url: 'https://easemytrip.com' },
          ]}
        />

        <Card>
          <p className="label-mono mb-3">Sparkline · base primitive</p>
          <div className="flex items-end justify-between mb-2">
            <span className="font-mono text-ink-soft" style={{ fontSize: 12 }}>
              BLR → NRT · 12 days
            </span>
            <span
              className="font-mono text-primary font-bold"
              style={{ fontSize: 16 }}
            >
              {fmtInr(SAMPLE_TREND[SAMPLE_TREND.length - 1])}
            </span>
          </div>
          <Sparkline data={SAMPLE_TREND} width={400} height={60} />
        </Card>

        <p
          className="text-center text-ink-muted font-mono pt-2 pb-4"
          style={{ fontSize: 11 }}
        >
          phase 4b complete · 15 components · all token-pure
        </p>
      </div>

      <TabBar
        active={tab}
        onChange={setTab}
        className="fixed bottom-0 left-0 right-0"
      />
    </main>
  );
}
