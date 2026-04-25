import * as React from 'react';
import Tag from '../Tag';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type CompareTagKind =
  | 'neutral'
  | 'good'
  | 'warn'
  | 'bad'
  | 'primary'
  | 'info'
  | 'inverse';

export type CompareSource = {
  source: string;            // 'Skyscanner', 'MakeMyTrip', etc.
  price: string;             // pre-formatted, e.g. '₹4,820'
  badge?: string;            // 'Cheapest' | '+6.6%' (relative to cheapest)
  badgeKind?: CompareTagKind;
  time?: string;             // '2 min ago'
  url?: string;              // external deep-link
};

export type ComparePanelProps = {
  flightTitle: string;       // 'IndiGo 6E · 07:25 → 09:55'
  flightMeta: string;        // 'BLR → DEL · Tue 12 May · non-stop'
  updatedLabel?: string;     // '6 SOURCES · UPDATED 2M AGO'
  rows: ReadonlyArray<CompareSource>;
  className?: string;
};

function ChevronRight() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-ink-muted flex-shrink-0"
      aria-hidden="true"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function ComparePanel({
  flightTitle,
  flightMeta,
  updatedLabel,
  rows,
  className,
}: ComparePanelProps) {
  return (
    <div
      className={cx(
        'bg-surface rounded-lg overflow-hidden',
        className,
      )}
      style={{ border: '1px solid var(--hairline)' }}
    >
      {/* Header bar */}
      <div
        className="flex justify-between items-center bg-surface-alt"
        style={{ padding: '14px 18px' }}
      >
        <div>
          <div className="font-bold text-ink" style={{ fontSize: 14 }}>
            {flightTitle}
          </div>
          <div
            className="font-mono text-ink-muted"
            style={{ fontSize: 11 }}
          >
            {flightMeta}
          </div>
        </div>
        {updatedLabel ? (
          <div
            className="font-mono uppercase text-ink-muted"
            style={{ fontSize: 11, letterSpacing: '0.1em' }}
          >
            {updatedLabel}
          </div>
        ) : null}
      </div>

      {/* Source rows */}
      {rows.map((row, idx) => {
        const Wrapper: 'a' | 'div' = row.url ? 'a' : 'div';
        const wrapperProps = row.url
          ? {
              href: row.url,
              target: '_blank',
              rel: 'noopener noreferrer',
            }
          : {};

        return (
          <Wrapper
            key={`${row.source}-${idx}`}
            {...wrapperProps}
            className={cx(
              'flex justify-between items-center transition-colors no-underline',
              row.url && 'hover:bg-surface-alt cursor-pointer',
            )}
            style={{
              padding: '12px 18px',
              borderTop: '1px solid var(--hairline)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="bg-surface-alt text-ink-soft font-mono font-bold flex items-center justify-center"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 4,
                  fontSize: 10,
                }}
              >
                {row.source.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-ink" style={{ fontSize: 13 }}>
                  {row.source}
                </div>
                {row.time ? (
                  <div
                    className="font-mono text-ink-muted"
                    style={{ fontSize: 10.5 }}
                  >
                    {row.time}
                  </div>
                ) : null}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {row.badge ? (
                <Tag kind={row.badgeKind ?? 'primary'}>{row.badge}</Tag>
              ) : null}
              <span
                className="font-mono font-bold text-ink text-right"
                style={{ fontSize: 16, letterSpacing: '-0.015em', minWidth: 70 }}
              >
                {row.price}
              </span>
              {row.url ? <ChevronRight /> : null}
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}

export default ComparePanel;
