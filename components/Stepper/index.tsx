'use client';

import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type StepperProps = {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
};

export function Stepper({
  value,
  onChange,
  min = 1,
  max = 9,
  step = 1,
  label,
  className,
}: StepperProps) {
  const dec = () => onChange(Math.max(min, value - step));
  const inc = () => onChange(Math.min(max, value + step));
  const atMin = value <= min;
  const atMax = value >= max;

  const btnBase: React.CSSProperties = {
    width: 32,
    height: 32,
    fontSize: 16,
  };

  return (
    <div className={cx('flex items-center gap-2', className)}>
      <button
        type="button"
        aria-label={`Decrease${label ? ' ' + label.toLowerCase() : ''}`}
        onClick={dec}
        disabled={atMin}
        className="rounded-md bg-surface text-ink font-mono font-bold transition-colors hover:bg-surface-alt disabled:cursor-not-allowed disabled:bg-surface-alt disabled:text-ink-faint"
        style={{ ...btnBase, border: '1px solid var(--border)' }}
      >
        −
      </button>
      <div
        className="text-center text-ink font-mono font-bold"
        style={{ minWidth: 32, fontSize: 16 }}
        aria-live="polite"
      >
        {value}
      </div>
      <button
        type="button"
        aria-label={`Increase${label ? ' ' + label.toLowerCase() : ''}`}
        onClick={inc}
        disabled={atMax}
        className="rounded-md bg-surface text-ink font-mono font-bold transition-colors hover:bg-surface-alt disabled:cursor-not-allowed disabled:bg-surface-alt disabled:text-ink-faint"
        style={{ ...btnBase, border: '1px solid var(--border)' }}
      >
        +
      </button>
      {label ? (
        <span className="ml-2 text-ink-soft" style={{ fontSize: 13 }}>
          {label}
        </span>
      ) : null}
    </div>
  );
}

export default Stepper;
