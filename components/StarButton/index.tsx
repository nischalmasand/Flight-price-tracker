'use client';

import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

const STAR_PATH =
  'M12 2.5l3.09 6.26 6.91 1-5 4.87L18.18 22 12 18.27 5.82 22 7 14.63 2 9.76l6.91-1L12 2.5z';

export type StarButtonProps = {
  starred?: boolean;
  size?: number;        // hit-area size; default 32
  iconSize?: number;    // SVG size; default 18
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

// Status indicator that toggles a flight as a favorite. Per DS spec it lives
// inside FlightCard's `actions` slot and never reads as a CTA — small, square,
// 18px icon in a 32px hit area; primary fill only when starred.
export const StarButton = React.forwardRef<HTMLButtonElement, StarButtonProps>(
  function StarButton(
    {
      starred = false,
      size = 32,
      iconSize = 18,
      className,
      onClick,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={starred}
        aria-label={starred ? 'Remove from favorites' : 'Add to favorites'}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
        className={cx(
          'inline-flex items-center justify-center rounded-md transition-colors duration-quick',
          starred
            ? 'bg-primary-softer text-primary hover:bg-primary-soft'
            : 'bg-transparent text-ink-muted hover:bg-surface-alt hover:text-ink',
          className,
        )}
        style={{ width: size, height: size, padding: 0 }}
        {...rest}
      >
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill={starred ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={STAR_PATH} />
        </svg>
      </button>
    );
  },
);

export default StarButton;
