import { ScreenHeaderL2 } from '@/components/ScreenHeader';
import NewSearchForm from './NewSearchForm';

export const dynamic = 'force-dynamic';

export default function NewSearchPage() {
  return (
    <main className="min-h-dvh pb-12">
      <header className="px-6 pt-8 pb-5 max-w-2xl mx-auto">
        <ScreenHeaderL2 meta="JAPTRACK" title="New search" backHref="/" />
      </header>

      <div className="px-6 max-w-2xl mx-auto">
        <NewSearchForm />
      </div>
    </main>
  );
}
