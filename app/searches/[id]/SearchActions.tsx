'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';

type Props = {
  id: number;
  enabled: boolean;
  label: string;
};

export default function SearchActions({ id, enabled, label }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState<'toggle' | 'delete' | null>(null);

  async function toggle() {
    setBusy('toggle');
    try {
      await fetch(`/api/searches/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !enabled }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function remove() {
    if (!confirm(`Delete "${label}" and all its history?`)) return;
    setBusy('delete');
    try {
      await fetch(`/api/searches/${id}`, { method: 'DELETE' });
      router.replace('/');
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="flex gap-2 pt-3">
      <Button
        variant="secondary"
        loading={busy === 'toggle'}
        onClick={toggle}
        className="flex-1"
      >
        {enabled ? 'Pause tracking' : 'Resume tracking'}
      </Button>
      <Button
        variant="destructive"
        loading={busy === 'delete'}
        onClick={remove}
      >
        Delete
      </Button>
    </div>
  );
}
