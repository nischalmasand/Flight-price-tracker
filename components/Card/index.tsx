import * as React from 'react';

export type CardProps = {
  sink?: boolean;
  padded?: boolean;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export function Card({
  sink = false,
  padded = true,
  className,
  children,
  ...rest
}: CardProps) {
  const base = sink ? 'card-sink' : 'card';
  const padding = padded ? '' : 'p-0';
  const cls = [base, padding, className].filter(Boolean).join(' ');
  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}

export default Card;
