// Tag a feed item as 'japan'/'blr'/'deal' based on title+summary keywords.
// `relevant = true` only when at least one of {japan, blr} hits AND a deal
// keyword hits. Conservative on purpose — false-positive flooding /offers
// kills the signal.

const JAPAN_KEYWORDS = [
  'japan',
  'tokyo',
  'osaka',
  'kyoto',
  'sapporo',
  'fukuoka',
  'okinawa',
  'narita',
  'haneda',
  'kansai',
  'nrt',
  'hnd',
  'kix',
  'cts',
  'fuk',
  'oka',
  'ana',
  'jal',
  'all nippon',
];

const BLR_KEYWORDS = ['bangalore', 'bengaluru', 'blr', 'kempegowda'];

const DEAL_KEYWORDS = [
  'sale',
  'deal',
  'discount',
  'offer',
  '% off',
  'fare',
  'cheap',
  'mistake fare',
  'glitch',
  'cashback',
  'flat ',
  'starting at',
  'from ₹',
  'introductory',
  'launch fare',
];

export type MatchResult = { tags: string[]; relevant: boolean };

export function classifyPost(
  title: string,
  summary?: string | null,
): MatchResult {
  const text = `${title} ${summary ?? ''}`.toLowerCase();
  const tags: string[] = [];
  let geoHit = false;

  if (JAPAN_KEYWORDS.some((k) => text.includes(k))) {
    tags.push('japan');
    geoHit = true;
  }
  if (BLR_KEYWORDS.some((k) => text.includes(k))) {
    tags.push('blr');
    geoHit = true;
  }

  let dealHit = false;
  if (DEAL_KEYWORDS.some((k) => text.includes(k))) {
    tags.push('deal');
    dealHit = true;
  }

  return { tags, relevant: geoHit && dealHit };
}
