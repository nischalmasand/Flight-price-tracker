'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/Button';
import Field, { FieldLabel } from '@/components/Field';

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') ?? '/';

  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.replace(next);
        router.refresh();
      } else if (res.status === 401) {
        setError("That password didn't work. Try again.");
      } else {
        setError('Something went wrong. Try again.');
      }
    } catch {
      setError('Network error. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
      <header>
        <p className="label-eyebrow mb-1">Private build</p>
        <h1
          className="text-3xl font-extrabold text-ink"
          style={{ letterSpacing: '-0.025em' }}
        >
          JapTrack
        </h1>
        <p className="text-ink-soft text-sm mt-1">Japan flights, watched.</p>
      </header>

      <div>
        <FieldLabel>Password</FieldLabel>
        <Field error={error !== null}>
          <input
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            className="input-bare"
            aria-invalid={error !== null}
            aria-describedby={error ? 'login-error' : undefined}
          />
        </Field>
        {error ? (
          <p
            id="login-error"
            className="font-mono text-bad mt-1.5"
            style={{ fontSize: 11 }}
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        loading={loading}
        disabled={password.length === 0}
        className="w-full"
      >
        Unlock
      </Button>

      <p
        className="text-center text-ink-muted font-mono"
        style={{ fontSize: 11 }}
      >
        v1 · single-user build
      </p>
    </form>
  );
}
