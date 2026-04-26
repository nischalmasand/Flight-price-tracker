'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import FavoriteRow, {
  type FavoriteRowTagKind,
} from '@/components/FavoriteRow';

type Props = {
  id: number;
  airlineCode: string;
  airlineName: string;
  flightNo?: string | null;
  origin: string;
  destination: string;
  departLabel: string;
  price: string;
  label?: string | null;
  starredAt: string;
  frozenNote: string;
  deepLink: string;
  isStale?: boolean;
  stops?: string;
};

export default function FavoriteRowItem(props: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [removed, setRemoved] = useState(false);

  function openDeepLink() {
    if (typeof window !== 'undefined') {
      window.open(props.deepLink, '_blank', 'noopener,noreferrer');
    }
  }

  function unstar() {
    if (!confirm('Remove from favorites?')) return;
    startTransition(async () => {
      await fetch(`/api/favorites/${props.id}`, { method: 'DELETE' });
      setRemoved(true);
      router.refresh();
    });
  }

  if (removed) return null;

  const tag = props.isStale ? 'Stale' : undefined;
  const tagKind: FavoriteRowTagKind | undefined = props.isStale
    ? 'warn'
    : undefined;

  return (
    <div style={{ opacity: isPending ? 0.5 : 1 }}>
      <FavoriteRow
        airlineCode={props.airlineCode}
        airlineName={props.airlineName}
        flightNo={props.flightNo}
        origin={props.origin}
        destination={props.destination}
        departLabel={props.departLabel}
        stops={props.stops}
        price={props.price}
        label={props.label}
        starredAt={props.starredAt}
        frozenNote={props.frozenNote}
        tag={tag}
        tagKind={tagKind}
        onClick={openDeepLink}
        onUnstar={unstar}
      />
    </div>
  );
}
