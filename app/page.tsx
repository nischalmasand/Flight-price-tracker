export default function Page() {
  return (
    <main className="min-h-dvh flex items-center justify-center p-8">
      <div className="card max-w-md text-center shadow-soft">
        <p className="label-eyebrow mb-3">
          <span className="text-primary mr-2">02a</span>Tokens · fonts
        </p>
        <h1
          className="text-3xl font-extrabold text-ink mb-2"
          style={{ letterSpacing: '-0.025em' }}
        >
          JapTrack
        </h1>
        <p className="text-ink-soft text-sm leading-relaxed">
          Sunrise Utility palette wired. Archivo + Geist Mono loaded.
          Primitives land in Phase 4a.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <button className="btn-primary">Track price</button>
          <button className="btn-secondary">Compare</button>
        </div>
        <p
          className="font-mono text-ink-muted mt-4"
          style={{ fontSize: 11, letterSpacing: '0.05em' }}
        >
          ₹4,820 · BLR → NRT · 07:25 → 09:55
        </p>
      </div>
    </main>
  );
}
