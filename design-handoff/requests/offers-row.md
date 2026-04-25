# Claude Design — JapTrack DS extension request

## Context (do not change)

JapTrack is a personal flight-price tracker (Bangalore → Japan), built on
the **Sunrise Utility** design system: warm cream surfaces, brand orange
`#e8541c`, Archivo + Geist Mono, tight radii (4 / 6 / 10 / 14 px), warm
orange-tinted shadows, "density beats decoration", verbal-first signals,
"one orange action per screen".

Beyond price tracking, the app ingests **deal posts** every 6h from a
curated set of sources — Reddit (5 subs), airline / OTA blogs (8),
aviation news (6), Indian travel news (2), Nitter for 8 handles. Posts
that mention Japan/BLR + a deal keyword get tagged `relevant=true`. The
`/offers` screen is where the user browses these.

## Source files to read first

- `design-handoff/v2/_tokens.jsx` — T tokens
- `design-handoff/v2/components.jsx` — primitives (Tag, SegmentedControl, Field)
- `design-handoff/v2/app_components.jsx` — FlightCard, WatchlistRow (the existing row patterns)
- `design-handoff/v2/usage.jsx` — do / don't rules
- `design-handoff/v2/screens.jsx::ScreenWatching` (or whichever has dense list patterns) — for typography rhythm

## What's needed

A **row pattern for an RSS deal post**, plus a **screen-level filter
chip group** at the top of `/offers`. Let users skim 8+ posts in one
glance and tap through to the source in their browser.

A deal post has:
- Source name — e.g. `r/IndianFlightDeals`, `Live From a Lounge`,
  `Air India newsroom`, `@flightdeals_in via Nitter`. Mixed origins.
- Title — the post headline. Often 60–140 chars.
- Summary — optional one-line excerpt, often 100–300 chars. Truncate.
- Tags — array of strings: `japan`, `blr`, `deal`. Zero, one, or more.
- Posted-at timestamp.
- URL to the original post (opens in OS browser).
- `relevant: boolean` — true when both a geo-keyword (japan/blr) and a
  deal-keyword (sale, % off, fare, mistake, etc.) hit.

## Where it lands in the app

- **Route:** `/offers`
- **Renders next to:** `ScreenHeaderL1` at top (eyebrow "OFFERS · 47",
  title "Latest deals" or similar).
- **Replaces / extends:** Brand new screen + brand new row.

## Hard constraints (from `usage.jsx`)

- **No hero gradients, no airline imagery, no decorative dividers.** The
  row is plain text + tags + timestamp. Maybe a small source-type
  indicator (text or icon).
- **Density beats decoration** — show 8+ rows on a 390-wide phone.
- **Pair color with words** — Tags do all the color work. Don't add
  colored bars or rails just to communicate "this is a deal".
- **One orange action per screen** — the screen has no primary CTA
  (everything is a list of external links). Don't introduce one.
- Numbers in Geist Mono (relative time goes in mono).

## Product constraints (from `handoff.md` + match.ts)

- Tags are limited to: `japan`, `blr`, `deal` (current set in
  `lib/feeds/match.ts`). Don't propose new tags — match the existing
  classifier.
- Source name can be long (e.g. "@SecretFlying via Nitter"). Truncate
  cleanly.
- Summary may be missing (some sources don't provide one). Row should
  still feel balanced when summary is absent.
- External links open in OS browser, full URL. Don't propose an in-app
  reader.

## Deliverable

Two new functions in `design-handoff/v2/app_components.jsx`:

### 1. `OfferRow`
```js
function OfferRow({ source, sourceType, title, summary, tags, time, relevant, url }) {
  // sourceType: 'reddit' | 'airline' | 'aviation' | 'news' | 'nitter'
}
```

Render in the artboard with at least 5 sample rows that cover:
1. Reddit post with summary and 2 tags
2. Airline newsroom with summary, no Japan tag (less interesting)
3. Aviation blog, long title, no summary
4. Nitter handle, short title, "relevant" highlighted
5. News piece with all 3 tags (`japan`, `blr`, `deal`)

For source type, your call: small mono prefix (e.g. `[reddit]`),
a tiny icon, or just rely on the source name. Density rules — pick the
lightest option that still communicates source type at a glance.

For "relevant" — the JSX could nudge the row visually (e.g. cream wash
like FlightCard's accent, or a `primary` Tag). Pick one. Don't double
up.

### 2. `OffersFilter`
A filter chip group at the top of the `/offers` screen. Two options:
`All` and `Japan-relevant`. Use the existing `SegmentedControl` if it
fits, or design a chip-style alternative if you think SegmentedControl
is too heavy here. Show count next to each label, e.g. "All · 47" /
"Japan-relevant · 12".

Wire into `_mount.jsx` as a new artboard inside `03 · App components`
(perhaps `offers-row` artboard).

Optionally, add a third function `ScreenOffers` to `screens_extra.jsx`
showing the assembled screen — `ScreenHeaderL1` + `OffersFilter` +
6 `OfferRow`s in a `<Phone>` shell. This is the most useful for me
because it gives a visual reference of the full screen for me to copy
the route layout from.

## Quality bar

`OfferRow` should feel like a quieter cousin of `WatchlistRow` —
similar height, similar typography hierarchy (primary text + smaller
mono caption), same border weight, same internal padding. Someone
scrolling `/offers` then tapping into `/searches/[id]` should feel they
are in the same app.

The biggest risk is over-decorating. RSS rows are utilitarian — resist
the urge to add favicon thumbnails, source-color dots, or accent bars.
Plain rows with small typographic hierarchy will carry the weight.

Don't invent new tokens. Don't introduce a new shadow tier. Don't add
swipe-to-archive affordances (out of scope).
