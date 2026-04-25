import * as React from 'react';
import Tag from '../Tag';
import Sparkline from '../Sparkline';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type WatchlistTagKind =
  | 'neutral'
  | 'good'
  | 'warn'
  | 'bad'
  | 'primary'
  | 'info'
  | 'inverse';

export type WatchlistRowProps = {
  route: string;             // 'BLR → DEL'
  date: string;              // 'Tue 12 May'
  alert?: string;            // '< ₹4,500' (optional threshold display)
  price: string;             // '₹4,820'
  tag: string;               // 'Good deal'
  tagKind?: WatchlistTagKind;
  trend: number[];           // sparkline data
  onClick?: () => void;
  actions?: React.ReactNode; // optional slot for chevron / star
  className?: string;
};

// Sparkline color follows the tag intent — good = green, warn = amber, etc.
function colorForKind(kind: WatchlistTagKind): string {
  switch (kind) {
    case 'good':
      return 'var(--good)';
    case 'warn':
      return 'var(--warn)';
    case 'bad':
      return 'var(--bad)';
    case 'primary':
      return 'var(--primary)';
    case 'info':
      return 'var(--info)';
    default:
      return 'var(--ink-muted)';
  }
}

export function WatchlistRow({
  route,
  date,
  alert,
  price,
  tag,
  tagKind = 'neutral',
  trend,
  onClick,
  actions,
  className,
}: WatchlistRowProps) {
  const Wrapper: 'button' | 'div' = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={cx(
        'w-full text-left bg-surface rounded-md transition-colors',
        onClick && 'hover:bg-surface-alt',
        className,
      )}
      style={{
        border: '1px solid var(--hairline)',
        padding: '14px 16px',
      }}
    >
      {/* Header: route/date+alert (left) + Tag (right) */}
      <div className="flex justify-between items-start" style={{ marginBottom: 8 }}>
        <div>
          <div className="font-bold text-ink" style={{ fontSize: 14 }}>
            {route}
          </div>
          <div
            className="font-mono text-ink-muted"
            style={{ fontSize: 11 }}
          >
            {date}
            {alert ? <> · alert {alert}</> : null}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Tag kind={tagKind}>{tag}</Tag>
          {actions}
        </div>
      </div>

      {/* Footer: sparkline (left) + price (right) */}
      <div className="flex justify-between items-center">
        <Sparkline
          data={trend}
          color={colorForKind(tagKind)}
          width={140}
          height={32}
          showLast={false}
        />
        <span
          className="font-mono font-bold text-ink"
          style={{ fontSize: 18, letterSpacing: '-0.02em' }}
        >
          {price}
        </span>
      </div>
    </Wrapper>
  );
}

export default WatchlistRow;
