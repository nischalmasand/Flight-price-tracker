'use client';

import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type SliderProps = {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  label?: string;
  formatValue?: (v: number) => string;
  className?: string;
};

export function Slider({
  value,
  onChange,
  min,
  max,
  step = 1,
  label,
  formatValue = (v) => String(v),
  className,
}: SliderProps) {
  const span = max - min || 1;
  const pct = Math.max(0, Math.min(100, ((value - min) / span) * 100));

  return (
    <div
      className={cx('bg-surface rounded-md', className)}
      style={{ border: '1px solid var(--hairline)', padding: 16 }}
    >
      {/* Header row: label + formatted value */}
      <div
        className="flex justify-between font-mono"
        style={{ marginBottom: 10, fontSize: 11 }}
      >
        <span className="text-ink-muted">{label}</span>
        <span className="text-ink font-bold">{formatValue(value)}</span>
      </div>

      {/* Track + fill + thumb, with native range overlaid for events */}
      <div className="relative" style={{ height: 36 }}>
        <input
          type="range"
          aria-label={label ?? 'Slider'}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.currentTarget.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        {/* Visual layer — purely cosmetic */}
        <div
          className="absolute left-0 right-0 pointer-events-none"
          style={{ top: '50%', transform: 'translateY(-50%)' }}
        >
          <div
            className="relative bg-surface-alt rounded-full"
            style={{ height: 4 }}
          >
            <div
              className="absolute left-0 top-0 h-full bg-primary rounded-full"
              style={{ width: `${pct}%` }}
            />
            <div
              className="absolute bg-primary rounded-full"
              style={{
                left: `${pct}%`,
                top: -8,
                width: 20,
                height: 20,
                transform: 'translateX(-50%)',
                border: '3px solid #fff',
                boxShadow: 'var(--shadow-soft)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Min / max labels */}
      <div
        className="flex justify-between font-mono text-ink-muted"
        style={{ marginTop: 8, fontSize: 10 }}
      >
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
}

export default Slider;
