export type FeedSource = {
  name: string;
  type: 'reddit' | 'airline' | 'aviation' | 'news' | 'nitter';
  url: string;
};

// Curated for India travelers + Japan deals.
// Nitter mirrors are listed last because most public mirrors are unreliable —
// the fetcher swallows per-source errors via Promise.allSettled.
export const FEED_SOURCES: FeedSource[] = [
  // Reddit
  { name: 'r/IndianFlightDeals', type: 'reddit', url: 'https://www.reddit.com/r/IndianFlightDeals/.rss' },
  { name: 'r/awardtravel', type: 'reddit', url: 'https://www.reddit.com/r/awardtravel/.rss' },
  { name: 'r/JapanTravel', type: 'reddit', url: 'https://www.reddit.com/r/JapanTravel/.rss' },
  { name: 'r/flights', type: 'reddit', url: 'https://www.reddit.com/r/flights/.rss' },
  { name: 'r/india', type: 'reddit', url: 'https://www.reddit.com/r/india/.rss' },

  // Airlines & OTAs
  { name: 'Air India newsroom', type: 'airline', url: 'https://www.airindia.com/news.rss' },
  { name: 'IndiGo press', type: 'airline', url: 'https://www.goindigo.in/rss/press.xml' },
  { name: 'Vistara press', type: 'airline', url: 'https://www.airvistara.com/in/en/about-us/news.rss' },
  { name: 'Singapore Airlines blog', type: 'airline', url: 'https://www.singaporeair.com/saar5/rss.xml' },
  { name: 'ANA newsroom', type: 'airline', url: 'https://www.anahd.co.jp/group/en/pr/index.rss' },
  { name: 'JAL press', type: 'airline', url: 'https://press.jal.co.jp/en/rss.xml' },
  { name: 'Cathay Pacific', type: 'airline', url: 'https://news.cathaypacific.com/rss-releases' },
  { name: 'Thai Airways', type: 'airline', url: 'https://www.thaiairways.com/en/rss/news.rss' },

  // Aviation news / deal blogs
  { name: 'Live From a Lounge', type: 'aviation', url: 'https://livefromalounge.com/feed/' },
  { name: 'OMAAT', type: 'aviation', url: 'https://onemileatatime.com/feed/' },
  { name: 'View From The Wing', type: 'aviation', url: 'https://viewfromthewing.com/feed/' },
  { name: 'God Save the Points', type: 'aviation', url: 'https://godsavethepoints.com/feed/' },
  { name: 'CardExpert · flight deals', type: 'aviation', url: 'https://www.cardexpert.in/category/flight-deals/feed/' },
  { name: 'Skift', type: 'aviation', url: 'https://skift.com/feed/' },

  // Mainstream
  { name: 'BBC Asia', type: 'news', url: 'http://feeds.bbci.co.uk/news/world/asia/rss.xml' },
  { name: 'TOI travel', type: 'news', url: 'https://timesofindia.indiatimes.com/rssfeeds/2647163.cms' },

  // Nitter — most break in 2026; fetcher is tolerant.
  { name: '@flightdeals_in', type: 'nitter', url: 'https://nitter.net/flightdeals_in/rss' },
  { name: '@TheFlightDeal', type: 'nitter', url: 'https://nitter.net/TheFlightDeal/rss' },
  { name: '@SecretFlying', type: 'nitter', url: 'https://nitter.net/SecretFlying/rss' },
  { name: '@AirlineFlyer', type: 'nitter', url: 'https://nitter.net/AirlineFlyer/rss' },
  { name: '@onemileatatime', type: 'nitter', url: 'https://nitter.net/onemileatatime/rss' },
  { name: '@DesiDealsIndia', type: 'nitter', url: 'https://nitter.net/DesiDealsIndia/rss' },
  { name: '@cardexpertindia', type: 'nitter', url: 'https://nitter.net/cardexpertindia/rss' },
  { name: '@livefromalounge', type: 'nitter', url: 'https://nitter.net/livefromalounge/rss' },
];
