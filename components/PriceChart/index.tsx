'use client';

import * as React from 'react';
import Sparkline from '../Sparkline';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type PriceRange = '7D' | '30D' | '90D' | '1Y';

export type PriceChartProps = {
  data: number[];            // numeric series for the active range
  current: string;           // formatted current price (e.g. '₹4,820')
  delta?: string;            // formatted delta vs avg (e.g. '↓ 17% from 30-day avg')
  deltaTone?: 'good' | 'warn' | 'bad' | 'neutral';
  range: PriceRange;
  onRangeChange?: (r: PriceRange) => void;
  startLabel?: string;       // 'Mar 26'
  midLabel?: string;         // 'Apr 10'
  endLabel?: string;         // 'Apr 25 · today'
  stats?: ReadonlyArray<{ label: string; value: string; meta?: string }>;
  className?: string;
};

const RANGES: ReadonlyArray<PriceRange> = ['7D', '30D', '90D', '1Y'];

const TONE_COLOR: Record<NonNullable<PriceChartProps['deltaTone']>, string> = {
  good: 'text-good',
  warn: 'text-warn',
  bad: 'text-bad',
  neutral: 'text-ink-muted',
};

export function PriceChart({
  data,
  current,
  delta,
  deltaTone = 'good',
  range,
  onRangeChange,
  startLabel,
  midLabel,
  endLabel,
  stats,
  className,
}: PriceChartProps) {
  return (
    <div
      className={cx('bg-surface rounded-lg', className)}
      style={{ border: '1px solid var(--hairline)', padding: 20 }}
    >
      {/* Header: title / current / delta + range tabs */}
      <div className="flex justify-between items-baseline" style={{ marginBottom: 14 }}>
        <div>
          <div className="label-mono">Price · last {range}</div>
          <div
            className="font-mono font-bold text-ink"
            style={{ fontSize: 26, letterSpacing: '-0.025em' }}
          >
            {current}
          </div>
          {delta ? (
            <div
              className={cx('font-mono', TONE_COLOR[deltaTone])}
              style={{ fontSize: 11 }}
            >
              {delta}
            </div>
          ) : null}
        </div>
        <div className="flex" style={{ gap: 4 }}>
          {RANGES.map((r) => {
            const active = r === range;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onRangeChange?.(r)}
                className={cx(
                  'font-mono font-bold rounded-sm transition-colors',
                  active ? 'bg-ink text-white' : 'bg-transparent text-ink-soft hover:text-ink',
                )}
                style={{
                  fontSize: 11,
                  padding: '4px 9px',
                }}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart — uses the Sparkline primitive at full width */}
      <Sparkline
        data={data}
        width={620}
        height={120}
        fillOpacity={0.1}
        showLast
        className="w-full"
      />

      {/* Date markers */}
      {(startLabel || midLabel || endLabel) ? (
        <div
          className="flex justify-between font-mono text-ink-muted"
          style={{ marginTop: 10, fontSize: 10.5 }}
        >
          <span>{startLabel}</span>
          <span>{midLabel}</span>
          <span>{endLabel}</span>
        </div>
      ) : null}

      {/* Stats grid (Lowest / Average / Highest) */}
      {stats && stats.length > 0 ? (
        <div
          className="grid grid-cols-3"
          style={{
            marginTop: 14,
            paddingTop: 14,
            borderTop: '1px solid var(--hairline)',
            gap: 16,
          }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div
                className="font-mono uppercase text-ink-muted"
                style={{ fontSize: 10, letterSpacing: '0.12em' }}
              >
                {s.label}
              </div>
              <div
                className="font-mono font-bold text-ink"
                style={{ fontSize: 16, marginTop: 2 }}
              >
                {s.value}
              </div>
              {s.meta ? (
                <div
                  className="font-mono text-ink-muted"
                  style={{ fontSize: 10 }}
                >
                  {s.meta}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default PriceChart;
