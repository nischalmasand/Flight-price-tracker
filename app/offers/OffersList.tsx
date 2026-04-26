'use client';

import { useState } from 'react';
import OfferRow, {
  OffersFilter,
  type OfferSourceType,
  type OffersFilterValue,
} from '@/components/OfferRow';
import { relTime } from '@/lib/format';

type Post = {
  id: number;
  sourceType: string;
  sourceName: string;
  title: string;
  summary: string | null;
  url: string;
  postedAt: Date | null;
  capturedAt: Date;
  tags: string[];
  relevant: boolean;
};

type Props = {
  allPosts: Post[];
  relevantPosts: Post[];
};

export default function OffersList({ allPosts, relevantPosts }: Props) {
  const [filter, setFilter] = useState<OffersFilterValue>('all');
  const posts = filter === 'all' ? allPosts : relevantPosts;

  return (
    <div className="space-y-4">
      <OffersFilter
        active={filter}
        allCount={allPosts.length}
        relevantCount={relevantPosts.length}
        onChange={setFilter}
      />

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="label-eyebrow mb-2">Nothing yet</p>
          <p className="text-ink-soft" style={{ fontSize: 14 }}>
            {filter === 'relevant'
              ? 'No Japan-relevant deals in the last poll.'
              : "Cron hasn't ingested any matching posts."}
          </p>
        </div>
      ) : (
        <ul className="space-y-2 list-none p-0 m-0">
          {posts.map((p) => (
            <li key={p.id}>
              <OfferRow
                source={p.sourceName}
                sourceType={p.sourceType as OfferSourceType}
                title={p.title}
                summary={p.summary}
                tags={p.tags}
                time={relTime(p.postedAt ?? p.capturedAt)}
                relevant={p.relevant}
                url={p.url}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
