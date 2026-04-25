import * as React from 'react';

export type AirlineMarkProps = {
  code: string;
  size?: number;
  className?: string;
};

export function AirlineMark({ code, size = 32, className }: AirlineMarkProps) {
  const base =
    'bg-surface-alt text-ink font-mono font-bold rounded-sm flex items-center justify-center flex-shrink-0';
  const cls = className ? `${base} ${className}` : base;
  return (
    <div
      className={cls}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
      }}
    >
      {code}
    </div>
  );
}

export default AirlineMark;
