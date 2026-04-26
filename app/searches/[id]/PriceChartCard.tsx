'use client';

import { useMemo, useState } from 'react';
import PriceChart, { type PriceRange } from '@/components/PriceChart';
import { fmtInr } from '@/lib/format';

const RANGE_DAYS: Record<PriceRange, number> = {
  '7D': 7,
  '30D': 30,
  '90D': 90,
  '1Y': 365,
};

type Props = {
  history: number[];     // ascending by time, full available range
  currentInr: number;
  avgInr: number;
  lowestInr: number;
  highestInr: number;
};

export default function PriceChartCard({
  history,
  currentInr,
  avgInr,
  lowestInr,
  highestInr,
}: Props) {
  const [range, setRange] = useState<PriceRange>('30D');

  const slice = useMemo(() => {
    const days = RANGE_DAYS[range];
    return history.slice(-days);
  }, [history, range]);

  const deltaPct = avgInr
    ? Math.round(((avgInr - currentInr) / avgInr) * 100)
    : 0;
  const tone: 'good' | 'bad' | 'neutral' =
    deltaPct >= 5 ? 'good' : deltaPct <= -5 ? 'bad' : 'neutral';
  const delta =
    deltaPct === 0
      ? `matches ${range} avg`
      : deltaPct > 0
        ? `↓ ${deltaPct}% from ${range} avg`
        : `↑ ${-deltaPct}% above ${range} avg`;

  return (
    <PriceChart
      data={slice}
      current={fmtInr(currentInr)}
      delta={delta}
      deltaTone={tone}
      range={range}
      onRangeChange={setRange}
      stats={[
        { label: 'Lowest', value: fmtInr(lowestInr) },
        { label: 'Average', value: fmtInr(avgInr) },
        { label: 'Highest', value: fmtInr(highestInr) },
      ]}
    />
  );
}
