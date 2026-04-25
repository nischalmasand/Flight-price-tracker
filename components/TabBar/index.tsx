'use client';

import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type TabKey = 'search' | 'watching' | 'alerts' | 'you';

export type TabItem = {
  key: TabKey;
  label: string;
  iconPath: string; // SVG path d="" string
};

// Phosphor-style outlines from foundations.jsx + _tokens.jsx::TabBar.
// Stroke width swaps 1.6 → 2 on active per DS spec.
export const TAB_ITEMS: ReadonlyArray<TabItem> = [
  {
    key: 'search',
    label: 'Search',
    iconPath: 'M21 21l-5.2-5.2M16 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z',
  },
  {
    key: 'watching',
    label: 'Watching',
    iconPath: 'M3 18l4-6 4 4 5-7 5 7',
  },
  {
    key: 'alerts',
    label: 'Alerts',
    iconPath:
      'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0',
  },
  {
    key: 'you',
    label: 'You',
    iconPath: 'M20 21a8 8 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  },
];

export type TabBarProps = {
  active: TabKey;
  onChange?: (key: TabKey) => void;
  className?: string;
};

// Presentational bottom nav. Phase 4c will wrap this with Next.js Link
// or wire onChange to router.push in the actual app.
export function TabBar({ active, onChange, className }: TabBarProps) {
  return (
    <nav
      className={cx(
        'bg-surface flex justify-around',
        className,
      )}
      style={{
        borderTop: '1px solid var(--hairline)',
        padding: '8px 12px 14px',
      }}
      aria-label="Primary"
    >
      {TAB_ITEMS.map((item) => {
        const isActive = item.key === active;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChange?.(item.key)}
            aria-current={isActive ? 'page' : undefined}
            className={cx(
              'flex flex-col items-center transition-colors',
              isActive ? 'text-primary' : 'text-ink-muted',
            )}
            style={{ gap: 2 }}
          >
            <svg
              width={22}
              height={22}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={isActive ? 2 : 1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={item.iconPath} />
            </svg>
            <span
              className="font-mono uppercase font-bold"
              style={{ fontSize: 9.5, letterSpacing: '0.08em' }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default TabBar;
