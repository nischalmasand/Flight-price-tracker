'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  id: number;
  deepLink: string;
};

export default function FavoriteActions({ id, deepLink }: Props) {
  const router = useRouter();
  const [removing, setRemoving] = useState(false);

  async function remove() {
    if (!confirm('Remove this from favorites?')) return;
    setRemoving(true);
    try {
      await fetch(`/api/favorites/${id}`, { method: 'DELETE' });
      router.refresh();
    } finally {
      setRemoving(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <a
        href={deepLink}
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono text-primary hover:text-primary-deep transition-colors"
        style={{ fontSize: 11, letterSpacing: '0.04em' }}
      >
        BOOK ↗
      </a>
      <button
        type="button"
        onClick={remove}
        disabled={removing}
        aria-label="Remove from favorites"
        className="font-mono text-ink-muted hover:text-bad transition-colors disabled:opacity-50"
        style={{ fontSize: 11, letterSpacing: '0.04em' }}
      >
        ✕
      </button>
    </div>
  );
}
