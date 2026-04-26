'use client';

import { useState } from 'react';
import SegmentedControl from '@/components/SegmentedControl';
import Tag from '@/components/Tag';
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
  const [filter, setFilter] = useState<'all' | 'relevant'>('all');

  const posts = filter === 'all' ? allPosts : relevantPosts;

  return (
    <div className="space-y-3">
      <SegmentedControl
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: `All · ${allPosts.length}` },
          { value: 'relevant', label: `Japan-relevant · ${relevantPosts.length}` },
        ]}
      />

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="label-eyebrow mb-2">Nothing yet</p>
          <p className="text-ink-soft" style={{ fontSize: 14 }}>
            Cron hasn't ingested any matching posts.
          </p>
        </div>
      ) : (
        <ul className="space-y-2 list-none p-0">
          {posts.map((p) => (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-surface rounded-md no-underline transition-colors hover:bg-surface-alt"
                style={{
                  border: '1px solid var(--hairline)',
                  padding: '12px 14px',
                }}
              >
                <div className="flex justify-between items-baseline gap-3 mb-1">
                  <span
                    className="font-mono text-ink-muted uppercase truncate"
                    style={{ fontSize: 10, letterSpacing: '0.1em' }}
                  >
                    {p.sourceName}
                  </span>
                  <span
                    className="font-mono text-ink-faint flex-shrink-0"
                    style={{ fontSize: 10 }}
                  >
                    {relTime(p.postedAt ?? p.capturedAt)}
                  </span>
                </div>
                <p
                  className="text-ink font-bold mb-1"
                  style={{ fontSize: 14, lineHeight: 1.35 }}
                >
                  {p.title}
                </p>
                {p.summary ? (
                  <p
                    className="text-ink-soft"
                    style={{
                      fontSize: 12.5,
                      lineHeight: 1.45,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {p.summary}
                  </p>
                ) : null}
                {p.tags.length > 0 ? (
                  <div className="flex gap-1.5 flex-wrap mt-2">
                    {p.tags.map((t) => (
                      <Tag
                        key={t}
                        kind={
                          t === 'japan'
                            ? 'primary'
                            : t === 'deal'
                              ? 'good'
                              : 'neutral'
                        }
                      >
                        {t}
                      </Tag>
                    ))}
                  </div>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
