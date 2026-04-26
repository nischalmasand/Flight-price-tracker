import Link from 'next/link';
import { ScreenHeaderL2 } from '@/components/ScreenHeader';
import NewSearchForm from './NewSearchForm';

export const dynamic = 'force-dynamic';

export default function NewSearchPage() {
  return (
    <main className="min-h-dvh pb-12">
      <header className="px-6 pt-8 pb-5 max-w-2xl mx-auto">
        <Link href="/" className="block no-underline">
          <ScreenHeaderL2
            meta="JAPTRACK"
            title="New search"
            onBack={() => {}}
          />
        </Link>
      </header>

      <div className="px-6 max-w-2xl mx-auto">
        <NewSearchForm />
      </div>
    </main>
  );
}
