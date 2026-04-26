'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Field, { FieldLabel } from '@/components/Field';
import SegmentedControl from '@/components/SegmentedControl';
import Stepper from '@/components/Stepper';
import Slider from '@/components/Slider';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { JAPAN_AIRPORTS, type JapanAirportCode } from '@/lib/japan-airports';
import { fmtInr } from '@/lib/format';

type TripType = 'one_way' | 'round_trip';
type Cabin = 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';

const CABIN_OPTIONS: ReadonlyArray<{ value: Cabin; label: string }> = [
  { value: 'ECONOMY', label: 'Economy' },
  { value: 'PREMIUM_ECONOMY', label: 'Premium' },
  { value: 'BUSINESS', label: 'Business' },
  { value: 'FIRST', label: 'First' },
];

function todayISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export default function NewSearchForm() {
  const router = useRouter();

  const [label, setLabel] = useState('BLR → Japan');
  const [tripType, setTripType] = useState<TripType>('round_trip');
  const [destinations, setDestinations] = useState<JapanAirportCode[]>([
    'NRT',
    'HND',
    'KIX',
  ]);
  const [departFrom, setDepartFrom] = useState(todayISO(30));
  const [departTo, setDepartTo] = useState(todayISO(33));
  const [returnFrom, setReturnFrom] = useState(todayISO(40));
  const [returnTo, setReturnTo] = useState(todayISO(43));
  const [pax, setPax] = useState(1);
  const [cabin, setCabin] = useState<Cabin>('ECONOMY');
  const [thresholdEnabled, setThresholdEnabled] = useState(true);
  const [thresholdInr, setThresholdInr] = useState(45000);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleDestination(code: JapanAirportCode) {
    setDestinations((cur) =>
      cur.includes(code) ? cur.filter((c) => c !== code) : [...cur, code],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (destinations.length === 0) {
      setError('Pick at least one destination.');
      return;
    }
    setSubmitting(true);
    try {
      const body = {
        label,
        origin: 'BLR',
        destinations,
        tripType,
        departFrom,
        departTo,
        returnFrom: tripType === 'round_trip' ? returnFrom : null,
        returnTo: tripType === 'round_trip' ? returnTo : null,
        pax,
        cabin,
        thresholdInr: thresholdEnabled ? thresholdInr : null,
      };
      const res = await fetch('/api/searches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(
          typeof data.error === 'string'
            ? data.error
            : 'Could not create search. Check the dates and try again.',
        );
        setSubmitting(false);
        return;
      }
      const created = await res.json();
      router.push(`/searches/${created.id}`);
      router.refresh();
    } catch {
      setError('Network error. Try again.');
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Label */}
      <div>
        <FieldLabel>Label</FieldLabel>
        <Field>
          <input
            className="input-bare"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={80}
          />
        </Field>
      </div>

      {/* Trip type */}
      <div>
        <FieldLabel>Trip</FieldLabel>
        <SegmentedControl
          value={tripType}
          onChange={setTripType}
          options={[
            { value: 'one_way', label: 'One way' },
            { value: 'round_trip', label: 'Round trip' },
          ]}
        />
      </div>

      {/* Destinations */}
      <Card>
        <p className="label-mono mb-3">Destinations · pick any</p>
        <div className="flex flex-wrap gap-2">
          {JAPAN_AIRPORTS.map((a) => {
            const on = destinations.includes(a.code);
            return (
              <button
                key={a.code}
                type="button"
                onClick={() => toggleDestination(a.code)}
                className={`rounded-md font-mono font-bold transition-colors ${
                  on
                    ? 'bg-primary text-white'
                    : 'bg-surface-alt text-ink-soft hover:bg-surface-sink'
                }`}
                style={{
                  fontSize: 12,
                  padding: '8px 12px',
                  letterSpacing: '0.04em',
                }}
              >
                {a.code} · {a.city}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Depart window */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <FieldLabel>Depart from</FieldLabel>
          <Field>
            <input
              type="date"
              className="input-bare font-mono"
              value={departFrom}
              onChange={(e) => setDepartFrom(e.target.value)}
              required
            />
          </Field>
        </div>
        <div>
          <FieldLabel>Depart to</FieldLabel>
          <Field>
            <input
              type="date"
              className="input-bare font-mono"
              value={departTo}
              onChange={(e) => setDepartTo(e.target.value)}
              min={departFrom}
              required
            />
          </Field>
        </div>
      </div>

      {/* Return window — only if round trip */}
      {tripType === 'round_trip' ? (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <FieldLabel>Return from</FieldLabel>
            <Field>
              <input
                type="date"
                className="input-bare font-mono"
                value={returnFrom}
                onChange={(e) => setReturnFrom(e.target.value)}
                min={departTo}
                required
              />
            </Field>
          </div>
          <div>
            <FieldLabel>Return to</FieldLabel>
            <Field>
              <input
                type="date"
                className="input-bare font-mono"
                value={returnTo}
                onChange={(e) => setReturnTo(e.target.value)}
                min={returnFrom}
                required
              />
            </Field>
          </div>
        </div>
      ) : null}

      {/* Cabin */}
      <div>
        <FieldLabel>Cabin</FieldLabel>
        <SegmentedControl
          value={cabin}
          onChange={setCabin}
          options={CABIN_OPTIONS}
        />
      </div>

      {/* Pax */}
      <Card>
        <p className="label-mono mb-3">Passengers</p>
        <Stepper value={pax} onChange={setPax} label="Adults" min={1} max={9} />
      </Card>

      {/* Threshold */}
      <Card padded={false} style={{ padding: 16 }}>
        <div className="flex justify-between items-center mb-3">
          <p className="label-mono">Price alert</p>
          <button
            type="button"
            onClick={() => setThresholdEnabled((v) => !v)}
            className={`font-mono font-bold rounded-sm transition-colors ${
              thresholdEnabled
                ? 'bg-ink text-white'
                : 'bg-surface-alt text-ink-soft'
            }`}
            style={{
              fontSize: 11,
              padding: '4px 9px',
              letterSpacing: '0.06em',
            }}
          >
            {thresholdEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
        {thresholdEnabled ? (
          <Slider
            value={thresholdInr}
            onChange={setThresholdInr}
            min={20000}
            max={120000}
            step={500}
            label="Alert below"
            formatValue={fmtInr}
          />
        ) : (
          <p
            className="font-mono text-ink-muted"
            style={{ fontSize: 12 }}
          >
            We'll still log every price; you just won't get pinged.
          </p>
        )}
      </Card>

      {error ? (
        <p
          className="font-mono text-bad"
          style={{ fontSize: 11 }}
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div className="flex gap-2 pt-2">
        <Button
          type="submit"
          size="lg"
          loading={submitting}
          className="flex-1"
        >
          Track this
        </Button>
      </div>
    </form>
  );
}
