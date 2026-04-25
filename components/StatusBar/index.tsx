import * as React from 'react';

// iOS-style status bar mockup — used in Phone-wrapped design reviews.
// Real device renders its own status bar; this component is presentational.
export function StatusBar({ time = '9:41' }: { time?: string }) {
  return (
    <div
      className="flex justify-between items-center text-ink"
      style={{ padding: '14px 22px 6px', fontSize: 14, fontWeight: 600 }}
    >
      <span>{time}</span>
      <div
        className="flex gap-1.5 items-center font-mono"
        style={{ fontSize: 11 }}
      >
        <span>●●●●●</span>
        <span style={{ marginLeft: 4 }}>5G</span>
        <span style={{ marginLeft: 4 }}>▮▮▮</span>
      </div>
    </div>
  );
}

export default StatusBar;
