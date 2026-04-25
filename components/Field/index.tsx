import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export type FieldProps = {
  error?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>;

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  function Field({ error, className, children, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={cx('field', error && 'field-error', className)}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

export type FieldLabelProps = {
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>;

export function FieldLabel({ className, children, ...rest }: FieldLabelProps) {
  return (
    <div className={cx('field-label', className)} {...rest}>
      {children}
    </div>
  );
}

export default Field;
