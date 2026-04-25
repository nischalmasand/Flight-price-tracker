import * as React from 'react';

export type SparklineProps = {
  data: number[];
  color?: string;       // any CSS color; defaults to var(--primary)
  width?: number;       // default 220
  height?: number;      // default 56
  fillOpacity?: number; // default 0.10
  showLast?: boolean;   // default true — dot at the end of the line
  dashed?: boolean;     // default false — dashes the line stroke
  className?: string;
};

export function Sparkline({
  data,
  color = 'var(--primary)',
  width = 220,
  height = 56,
  fillOpacity = 0.1,
  showLast = true,
  dashed = false,
  className,
}: SparklineProps) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map<[number, number]>((v, i) => [
    (i / (data.length - 1)) * width,
    height - ((v - min) / range) * (height - 6) - 3,
  ]);
  const path = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(' ');
  const area = `${path} L ${width} ${height} L 0 ${height} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg
      width={width}
      height={height}
      className={className}
      style={{ display: 'block' }}
      role="img"
      aria-label="Price trend"
    >
      <path d={area} fill={color} opacity={fillOpacity} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '3 3' : undefined}
      />
      {showLast ? <circle cx={last[0]} cy={last[1]} r={3} fill={color} /> : null}
    </svg>
  );
}

export default Sparkline;
