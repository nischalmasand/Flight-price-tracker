import Parser from 'rss-parser';
import pLimit from 'p-limit';
import { FEED_SOURCES, type FeedSource } from './sources';
import { classifyPost } from './match';

export type ParsedDealPost = {
  sourceType: FeedSource['type'];
  sourceName: string;
  title: string;
  summary: string | null;
  url: string;
  postedAt: Date | null;
  tags: string[];
  relevant: boolean;
};

const parser: Parser = new Parser({ timeout: 10_000 });
const limit = pLimit(6);

async function fetchOne(src: FeedSource): Promise<ParsedDealPost[]> {
  try {
    const feed = await parser.parseURL(src.url);
    const items = feed.items ?? [];
    const out: ParsedDealPost[] = [];
    for (const item of items.slice(0, 25)) {
      const url = item.link;
      const title = item.title;
      if (!url || !title) continue;
      const summary = item.contentSnippet ?? item.content ?? null;
      const { tags, relevant } = classifyPost(title, summary);
      out.push({
        sourceType: src.type,
        sourceName: src.name,
        title: title.slice(0, 240),
        summary: summary ? summary.slice(0, 600) : null,
        url,
        postedAt: item.isoDate ? new Date(item.isoDate) : null,
        tags,
        relevant,
      });
    }
    return out;
  } catch (err) {
    console.warn(
      '[feeds] failed',
      src.name,
      err instanceof Error ? err.message : err,
    );
    return [];
  }
}

// Fetches every source in parallel (max 6 concurrent), swallows per-source
// errors, returns the deduped list keyed by url.
export async function fetchAllFeeds(): Promise<ParsedDealPost[]> {
  const tasks = FEED_SOURCES.map((src) => limit(() => fetchOne(src)));
  const results = await Promise.allSettled(tasks);

  const flat: ParsedDealPost[] = [];
  for (const r of results) {
    if (r.status === 'fulfilled') flat.push(...r.value);
  }

  const byUrl = new Map<string, ParsedDealPost>();
  for (const p of flat) {
    if (!byUrl.has(p.url)) byUrl.set(p.url, p);
  }
  return [...byUrl.values()];
}
