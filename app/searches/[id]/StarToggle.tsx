'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import StarButton from '@/components/StarButton';

type Props = {
  searchId: number;
  airlineCode: string;
  flightNo?: string | null;
  totalInr: number;
  stops: number;
  departDate: string;
  returnDate?: string | null;
  origin: string;
  destination: string;
  deepLink: string;
};

export default function StarToggle(props: Props) {
  const router = useRouter();
  const [starred, setStarred] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    if (starred || busy) return;
    setBusy(true);
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          searchId: props.searchId,
          airline: props.airlineCode,
          flightNo: props.flightNo ?? null,
          totalInr: props.totalInr,
          stops: props.stops,
          departDate: props.departDate,
          returnDate: props.returnDate ?? null,
          origin: props.origin,
          destination: props.destination,
          deepLink: props.deepLink,
        }),
      });
      if (res.ok) {
        setStarred(true);
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return <StarButton starred={starred} onClick={handleClick} disabled={busy} />;
}
