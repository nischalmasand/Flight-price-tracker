import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

// Mockup wrapper — used in design reviews to render a screen inside a
// phone-shaped frame. Real app screens render directly without this.
export type PhoneProps = {
  className?: string;
  children: React.ReactNode;
};

export function Phone({ className, children }: PhoneProps) {
  return (
    <div
      className={cx('w-full h-full bg-bg text-ink overflow-hidden', className)}
      style={{ padding: 16 }}
    >
      <div
        className="bg-bg flex flex-col h-full overflow-hidden"
        style={{
          borderRadius: 32,
          border: '1px solid var(--hairline-strong)',
          boxShadow: 'var(--shadow-lift)',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default Phone;
