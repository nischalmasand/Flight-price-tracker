'use client';

import * as React from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'inverted'
  | 'destructive';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconOnly?: boolean;
  round?: boolean;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  inverted: 'btn-inverted',
  destructive: 'btn-destructive',
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg w-full sm:w-auto',
};

// Pads for square icon-only buttons (no text). Tuned to keep ~32 / 40 / 52 height.
const ICON_ONLY_PAD: Record<ButtonSize, string> = {
  sm: 'p-1.5',
  md: 'p-2',
  lg: 'p-3',
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

const Spinner = () => (
  <span
    aria-hidden="true"
    className="inline-block animate-spin rounded-full"
    style={{
      width: 12,
      height: 12,
      border: '1.5px solid #fff',
      borderTopColor: 'transparent',
    }}
  />
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconOnly = false,
      round = false,
      className,
      children,
      disabled,
      type = 'button',
      ...rest
    },
    ref,
  ) {
    const leading = loading ? <Spinner /> : icon;

    const classes = cx(
      VARIANT_CLASS[variant],
      SIZE_CLASS[size],
      // Primary gets a focus ring (kept for accessibility on non-mobile).
      variant === 'primary' && 'focus:outline-none focus:shadow-focus',
      iconOnly && ICON_ONLY_PAD[size],
      round && 'rounded-full',
      loading && 'opacity-85 pointer-events-none',
      className,
    );

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={classes}
        {...rest}
      >
        {leading}
        {!iconOnly && children}
      </button>
    );
  },
);

export default Button;
