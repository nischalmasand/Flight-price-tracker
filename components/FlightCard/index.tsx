import * as React from 'react';
import AirlineMark from '../AirlineMark';
import Tag from '../Tag';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type FlightCardTagKind =
  | 'neutral'
  | 'good'
  | 'warn'
  | 'bad'
  | 'primary'
  | 'info'
  | 'inverse';

export type FlightCardProps = {
  airlineCode: string;       // 2-letter IATA, e.g. '6E'
  airlineName: string;       // e.g. 'IndiGo'
  departTime: string;        // 'HH:MM'
  arriveTime: string;        // 'HH:MM'
  duration: string;          // '2h 30m'
  stops: string;             // 'non-stop' | '1 stop · HYD' | 'non-stop · +1'
  price: string;             // pre-formatted, e.g. '₹4,820'
  tag?: string;              // verbal label
  tagKind?: FlightCardTagKind;
  accent?: boolean;          // cream wash + primary-soft border for cheapest
  actions?: React.ReactNode; // optional slot for star / favorite / etc.
  onClick?: () => void;
  className?: string;
};

export function FlightCard({
  airlineCode,
  airlineName,
  departTime,
  arriveTime,
  duration,
  stops,
  price,
  tag,
  tagKind = 'neutral',
  accent,
  actions,
  onClick,
  className,
}: FlightCardProps) {
  const Wrapper: 'button' | 'div' = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={cx(
        'w-full text-left rounded-md transition-colors',
        accent ? 'bg-cream' : 'bg-surface hover:bg-surface-alt',
        className,
      )}
      style={{
        border: `1px solid ${accent ? 'var(--primary-soft)' : 'var(--hairline)'}`,
        padding: '12px 14px',
      }}
    >
      <div className="flex items-center gap-3">
        <AirlineMark code={airlineCode} size={32} />

        {/* Depart time + airline */}
        <div className="flex flex-col" style={{ minWidth: 70 }}>
          <span
            className="text-ink font-mono font-bold"
            style={{ fontSize: 14, letterSpacing: '-0.01em' }}
          >
            {departTime}
          </span>
          <span
            className="text-ink-muted font-mono"
            style={{ fontSize: 10.5 }}
          >
            {airlineName}
          </span>
        </div>

        {/* Center: duration + connector + stops */}
        <div className="flex-1 text-center" style={{ padding: '0 6px' }}>
          <div
            className="text-ink-muted font-mono"
            style={{ fontSize: 10.5, letterSpacing: '0.05em' }}
          >
            {duration}
          </div>
          <div
            className="relative"
            style={{
              height: 1,
              background: 'var(--hairline-strong)',
              margin: '5px 0',
            }}
          >
            <span
              aria-hidden="true"
              className="absolute bg-primary"
              style={{
                left: '50%',
                top: -3,
                width: 6,
                height: 6,
                borderRadius: '50%',
                transform: 'translateX(-50%)',
              }}
            />
          </div>
          <div
            className="text-ink-muted font-mono"
            style={{ fontSize: 10.5 }}
          >
            {stops}
          </div>
        </div>

        {/* Arrive time */}
        <div
          className="text-right"
          style={{ minWidth: 56 }}
        >
          <span
            className="text-ink font-mono font-bold"
            style={{ fontSize: 14, letterSpacing: '-0.01em' }}
          >
            {arriveTime}
          </span>
        </div>

        {/* Price + Tag */}
        <div className="text-right flex flex-col items-end" style={{ minWidth: 88 }}>
          <span
            className="text-ink font-mono font-bold"
            style={{ fontSize: 18, letterSpacing: '-0.025em' }}
          >
            {price}
          </span>
          {tag ? (
            <span style={{ marginTop: 2 }}>
              <Tag kind={tagKind}>{tag}</Tag>
            </span>
          ) : null}
        </div>

        {actions ? <div className="ml-1">{actions}</div> : null}
      </div>
    </Wrapper>
  );
}

export default FlightCard;
