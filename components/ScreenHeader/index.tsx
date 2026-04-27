import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

// ── L1: eyebrow + big greeting / page title ─────────────────────────
export type ScreenHeaderL1Props = {
  eyebrow: string;
  title: string;
  className?: string;
};

export function ScreenHeaderL1({
  eyebrow,
  title,
  className,
}: ScreenHeaderL1Props) {
  return (
    <header
      className={cx('bg-surface rounded-lg', className)}
      style={{
        border: '1px solid var(--hairline)',
        padding: '14px 18px',
      }}
    >
      <div
        className="font-mono uppercase text-ink-muted"
        style={{ fontSize: 10.5, letterSpacing: '0.14em' }}
      >
        {eyebrow}
      </div>
      <h1
        className="text-ink font-bold"
        style={{
          fontSize: 22,
          letterSpacing: '-0.02em',
          margin: 0,
          marginTop: 2,
        }}
      >
        {title}
      </h1>
    </header>
  );
}

// ── L2: back chevron + meta + title + optional action ──────────────
// Server-component friendly — `backHref` (string) instead of onBack callback.
// Drops `'use client'` so it slots into RSC pages directly.
export type ScreenHeaderL2Props = {
  meta: string;
  title: string;
  backHref?: string;        // when set, the chevron is an <a href>
  action?: React.ReactNode; // right-side icon button (filter, share, etc.)
  className?: string;
};

function BackChevron() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export function ScreenHeaderL2({
  meta,
  title,
  backHref,
  action,
  className,
}: ScreenHeaderL2Props) {
  return (
    <header
      className={cx(
        'bg-surface rounded-lg flex items-center',
        className,
      )}
      style={{
        border: '1px solid var(--hairline)',
        padding: '14px 18px',
        gap: 12,
      }}
    >
      {backHref ? (
        <a
          href={backHref}
          aria-label="Back"
          className="text-ink hover:text-primary transition-colors no-underline"
        >
          <BackChevron />
        </a>
      ) : null}
      <div className="flex-1 min-w-0">
        <div
          className="font-mono text-ink-muted truncate"
          style={{ fontSize: 10.5 }}
        >
          {meta}
        </div>
        <div
          className="text-ink font-bold truncate"
          style={{ fontSize: 16 }}
        >
          {title}
        </div>
      </div>
      {action ? <div className="flex-shrink-0">{action}</div> : null}
    </header>
  );
}

export default ScreenHeaderL1;
