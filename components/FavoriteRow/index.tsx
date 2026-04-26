import * as React from 'react';
import AirlineMark from '../AirlineMark';
import Tag from '../Tag';
import StarButton from '../StarButton';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type FavoriteRowTagKind =
  | 'neutral'
  | 'good'
  | 'warn'
  | 'bad'
  | 'primary'
  | 'info'
  | 'inverse';

export type FavoriteRowProps = {
  airlineCode: string;       // 'NH'
  airlineName: string;       // 'ANA'
  flightNo?: string | null;  // 'NH 828'
  origin: string;            // 'BLR'
  destination: string;       // 'HND'
  departLabel: string;       // pre-formatted, e.g. 'Tue 12 May'
  departTime?: string;       // optional itinerary detail
  arriveTime?: string;
  duration?: string;
  stops?: string;            // 'non-stop' | '1 stop · NRT'
  price: string;             // '₹54,820'
  label?: string | null;
  starredAt: string;         // pre-formatted, e.g. '3d ago'
  frozenNote?: string;       // 'frozen 3 Apr'
  tag?: string;
  tagKind?: FavoriteRowTagKind;
  onUnstar?: () => void;
  onClick?: () => void;
  className?: string;
};

export function FavoriteRow({
  airlineCode,
  airlineName,
  flightNo,
  origin,
  destination,
  departLabel,
  departTime,
  arriveTime,
  duration,
  stops,
  price,
  label,
  starredAt,
  frozenNote = 'frozen at star',
  tag,
  tagKind,
  onUnstar,
  onClick,
  className,
}: FavoriteRowProps) {
  const showItinerary = departTime || arriveTime || duration || stops;

  // Rendered as a <div> (not <button>) so the StarButton inside is valid HTML.
  // role/tabIndex/onKeyDown make it keyboard-accessible when onClick is set.
  const interactive = Boolean(onClick);

  return (
    <div
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      className={cx(
        'block w-full text-left bg-surface rounded-lg transition-colors',
        interactive && 'cursor-pointer hover:bg-surface-alt',
        className,
      )}
      style={{
        border: '1px solid var(--hairline)',
        padding: '12px 14px',
      }}
    >
      {/* Top line: airline mark · label-or-airline · price · star */}
      <div className="flex items-center gap-3">
        <AirlineMark code={airlineCode} size={32} />

        <div className="flex-1 min-w-0">
          {label ? (
            <div
              className="text-ink font-bold leading-tight"
              style={{ fontSize: 13.5, letterSpacing: '-0.005em' }}
            >
              {label}
            </div>
          ) : (
            <div
              className="text-ink font-bold"
              style={{ fontSize: 13.5, letterSpacing: '-0.005em' }}
            >
              {airlineName}
              {flightNo ? (
                <span
                  className="font-mono text-ink-muted"
                  style={{ fontWeight: 500 }}
                >
                  {' · '}
                  {flightNo}
                </span>
              ) : null}
            </div>
          )}
          <div
            className="font-mono text-ink-muted truncate"
            style={{ fontSize: 10.5, marginTop: 2 }}
          >
            {origin} → {destination} · {departLabel}
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <div
            className="font-mono font-bold text-ink"
            style={{ fontSize: 17, letterSpacing: '-0.02em' }}
          >
            {price}
          </div>
          <div
            className="font-mono text-ink-muted"
            style={{ fontSize: 10, marginTop: 1 }}
          >
            {frozenNote}
          </div>
        </div>

        {onUnstar ? <StarButton starred onClick={onUnstar} /> : null}
      </div>

      {/* Bottom line: itinerary + meta — dashed top border per DS spec */}
      <div
        className="flex items-center justify-between"
        style={{
          marginTop: 8,
          paddingTop: 8,
          borderTop: '1px dashed var(--hairline)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          {showItinerary ? (
            <>
              {departTime ? (
                <span
                  className="font-mono font-bold text-ink"
                  style={{ fontSize: 11 }}
                >
                  {departTime}
                </span>
              ) : null}
              {duration ? (
                <span
                  className="font-mono text-ink-muted"
                  style={{ fontSize: 10.5 }}
                >
                  {duration}
                </span>
              ) : null}
              {arriveTime ? (
                <span
                  className="font-mono font-bold text-ink"
                  style={{ fontSize: 11 }}
                >
                  {arriveTime}
                </span>
              ) : null}
              {stops ? (
                <span
                  className="font-mono text-ink-muted truncate"
                  style={{ fontSize: 10.5 }}
                >
                  · {stops}
                </span>
              ) : null}
            </>
          ) : (
            <span
              className="font-mono text-ink-muted"
              style={{ fontSize: 10.5 }}
            >
              snapshot · no itinerary saved
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {tag ? <Tag kind={tagKind ?? 'neutral'}>{tag}</Tag> : null}
          <span
            className="font-mono text-ink-muted"
            style={{ fontSize: 10.5 }}
          >
            starred {starredAt}
          </span>
        </div>
      </div>
    </div>
  );
}

export default FavoriteRow;
