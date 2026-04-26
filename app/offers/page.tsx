import Link from 'next/link';
import { ScreenHeaderL2 } from '@/components/ScreenHeader';
import { getDealPosts } from '@/lib/data';
import OffersList from './OffersList';

export const dynamic = 'force-dynamic';

async function loadOffers() {
  try {
    const [all, relevant] = await Promise.all([
      getDealPosts(),
      getDealPosts({ relevant: true }),
    ]);
    return { all, relevant, status: 'ok' as const };
  } catch {
    return { all: [], relevant: [], status: 'unconfigured' as const };
  }
}

export default async function OffersPage() {
  const { all, relevant, status } = await loadOffers();

  return (
    <main className="min-h-dvh pb-12">
      <header className="px-6 pt-8 pb-5 max-w-2xl mx-auto">
        <Link href="/" className="block no-underline">
          <ScreenHeaderL2
            meta="JAPTRACK"
            title="Offers"
            onBack={() => {}}
          />
        </Link>
        <p
          className="font-mono text-ink-muted mt-2 px-1"
          style={{ fontSize: 11, letterSpacing: '0.04em' }}
        >
          Curated RSS · refreshed every 6h.
        </p>
      </header>

      <div className="px-6 max-w-2xl mx-auto">
        {status === 'unconfigured' ? (
          <p
            className="font-mono text-ink-muted"
            style={{ fontSize: 12 }}
          >
            Database not configured.
          </p>
        ) : (
          <OffersList allPosts={all} relevantPosts={relevant} />
        )}
      </div>
    </main>
  );
}
