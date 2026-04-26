import * as React from 'react';
import Tag, { type TagProps } from '../Tag';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type OfferSourceType =
  | 'reddit'
  | 'airline'
  | 'aviation'
  | 'news'
  | 'nitter';

const TYPE_LABEL: Record<OfferSourceType, string> = {
  reddit: 'reddit',
  airline: 'airline',
  aviation: 'aviation',
  news: 'news',
  nitter: 'nitter',
};

function tagKindFor(t: string): TagProps['kind'] {
  if (t === 'japan' || t === 'blr') return 'info';
  if (t === 'deal') return 'good';
  return 'neutral';
}

export type OfferRowProps = {
  source: string;                  // 'r/IndianFlightDeals'
  sourceType: OfferSourceType;
  title: string;
  summary?: string | null;
  tags?: ReadonlyArray<string>;
  time: string;                    // pre-formatted, e.g. '2h ago'
  relevant?: boolean;              // applies cream wash + primary-soft border
  url?: string;                    // when set, the row is an external link
  className?: string;
};

export function OfferRow({
  source,
  sourceType,
  title,
  summary,
  tags,
  time,
  relevant,
  url,
  className,
}: OfferRowProps) {
  const Wrapper: 'a' | 'div' = url ? 'a' : 'div';
  const wrapperProps = url
    ? { href: url, target: '_blank' as const, rel: 'noopener noreferrer' }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={cx(
        'block rounded-lg no-underline transition-colors',
        relevant ? 'bg-cream' : 'bg-surface',
        url && (relevant ? 'hover:bg-primary-soft' : 'hover:bg-surface-alt'),
        className,
      )}
      style={{
        border: `1px solid ${relevant ? 'var(--primary-soft)' : 'var(--hairline)'}`,
        padding: '12px 14px',
      }}
    >
      {/* Source line — mono [type] prefix · source name · relative time */}
      <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
        <span
          className="font-mono font-bold text-ink-muted lowercase flex-shrink-0"
          style={{ fontSize: 10, letterSpacing: '0.08em' }}
        >
          [{TYPE_LABEL[sourceType]}]
        </span>
        <span
          className="font-mono text-ink-soft truncate flex-1 min-w-0"
          style={{ fontSize: 11, fontWeight: 600 }}
        >
          {source}
        </span>
        <span
          className="font-mono text-ink-muted flex-shrink-0"
          style={{ fontSize: 10.5 }}
        >
          {time}
        </span>
      </div>

      {/* Title — primary scannable text */}
      <div
        className="text-ink font-bold"
        style={{ fontSize: 13.5, lineHeight: 1.35, letterSpacing: '-0.005em' }}
      >
        {title}
      </div>

      {/* Summary — optional, 2-line clamp */}
      {summary ? (
        <div
          className="text-ink-soft"
          style={{
            fontSize: 12.5,
            lineHeight: 1.45,
            marginTop: 4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {summary}
        </div>
      ) : null}

      {/* Tags */}
      {tags && tags.length > 0 ? (
        <div className="flex gap-1.5 flex-wrap" style={{ marginTop: 8 }}>
          {tags.map((t) => (
            <Tag key={t} kind={tagKindFor(t)}>
              {t}
            </Tag>
          ))}
        </div>
      ) : null}
    </Wrapper>
  );
}

// ────────────────────────────────────────────────────────────────────────────

export type OffersFilterValue = 'all' | 'relevant';

export type OffersFilterProps = {
  active: OffersFilterValue;
  allCount: number;
  relevantCount: number;
  onChange: (v: OffersFilterValue) => void;
  className?: string;
};

// Chip-style filter — DS choice over SegmentedControl. The active count uses
// a custom warm-on-ink tone (`#cbc4b8`) carried 1:1 from the JSX spec.
export function OffersFilter({
  active,
  allCount,
  relevantCount,
  onChange,
  className,
}: OffersFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Filter offers"
      className={cx('flex gap-1.5', className)}
    >
      <Chip
        label="All"
        count={allCount}
        on={active === 'all'}
        onClick={() => onChange('all')}
      />
      <Chip
        label="Japan-relevant"
        count={relevantCount}
        on={active === 'relevant'}
        onClick={() => onChange('relevant')}
      />
    </div>
  );
}

function Chip({
  label,
  count,
  on,
  onClick,
}: {
  label: string;
  count: number;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={cx(
        'inline-flex items-center gap-1.5 font-sans font-bold transition-colors',
        on
          ? 'bg-ink text-white border-0'
          : 'bg-surface text-ink hover:bg-surface-alt',
      )}
      style={{
        fontSize: 12.5,
        padding: '6px 12px',
        borderRadius: 5,
        border: on ? 'none' : '1px solid var(--border)',
      }}
    >
      {label}
      <span
        className="font-mono font-bold"
        style={{
          fontSize: 11,
          color: on ? '#cbc4b8' : 'var(--ink-muted)',
        }}
      >
        · {count}
      </span>
    </button>
  );
}

export default OfferRow;
