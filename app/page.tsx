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
import { fmtInr } from '@/lib/format';

const SAMPLE_TREND = [
  42100, 41800, 39200, 38400, 41600, 39800,
  38100, 36400, 37200, 35900, 34800, 35100,
];

export default function PrimitivesShowcase() {
  const [trip, setTrip] = useState<'one_way' | 'round_trip' | 'multi'>('round_trip');
  const [pax, setPax] = useState(1);
  const [budget, setBudget] = useState(45000);
  const [tab, setTab] = useState<TabKey>('watching');

  return (
    <main className="min-h-dvh pb-24">
      <header className="px-6 pt-10 pb-6 max-w-xl mx-auto">
        <p className="label-eyebrow mb-2">
          <span className="text-primary mr-2">04A</span>Primitives showcase
        </p>
        <h1
          className="text-3xl font-extrabold text-ink"
          style={{ letterSpacing: '-0.025em' }}
        >
          JapTrack
        </h1>
        <p className="text-ink-soft text-sm mt-1">
          All 10 DS primitives ported. Real screens land in Phase 4c.
        </p>
      </header>

      <div className="px-6 max-w-xl mx-auto space-y-4">
        <Card>
          <p className="label-mono mb-3">Buttons · 5 variants</p>
          <div className="flex gap-2 flex-wrap mb-3">
            <Button>Track price</Button>
            <Button variant="secondary">Compare 6 sites</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="inverted">Set alert</Button>
            <Button variant="destructive">Stop tracking</Button>
          </div>
          <p className="label-mono mb-2 mt-4">3 sizes</p>
          <div className="flex gap-2 flex-wrap items-center mb-3">
            <Button size="sm">Search</Button>
            <Button size="md">Search flights</Button>
            <Button size="lg">Search flights</Button>
          </div>
          <p className="label-mono mb-2 mt-4">States</p>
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
                <div
                  className="text-ink font-semibold"
                  style={{ fontSize: 15 }}
                >
                  Bengaluru
                </div>
                <div
                  className="font-mono text-ink-muted"
                  style={{ fontSize: 11 }}
                >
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
              <p
                className="font-mono text-bad mt-1.5"
                style={{ fontSize: 11 }}
              >
                No airport matches “Delli”. Did you mean Delhi?
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="label-mono mb-3">Segmented control</p>
          <SegmentedControl
            value={trip}
            onChange={setTrip}
            options={[
              { value: 'one_way', label: 'One way' },
              { value: 'round_trip', label: 'Round trip' },
              { value: 'multi', label: 'Multi-city' },
            ]}
          />
          <p
            className="font-mono text-ink-muted mt-2"
            style={{ fontSize: 11 }}
          >
            Selected: {trip}
          </p>
        </Card>

        <Card>
          <p className="label-mono mb-3">Stepper</p>
          <Stepper value={pax} onChange={setPax} label="Adults" />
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

        <Card>
          <p className="label-mono mb-3">Sparkline</p>
          <div className="flex items-end justify-between mb-2">
            <span
              className="font-mono text-ink-soft"
              style={{ fontSize: 12 }}
            >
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
          phase 4a complete · 10 primitives · all token-pure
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
