# Claude Design — JapTrack DS extension request

## Context (do not change)

JapTrack is a personal flight-price tracker (Bangalore → Japan), built on
the **Sunrise Utility** design system: warm cream surfaces, brand orange
`#e8541c`, Archivo + Geist Mono, tight radii (4 / 6 / 10 / 14 px), warm
orange-tinted shadows, "density beats decoration", verbal-first signals,
"one orange action per screen".

The app already supports saved searches (which track the cheapest flight
on a route) — and now needs **favorites of specific flights**. A user
sees a flight result they like, taps a star, and that exact offer is
pinned forever — surviving even when the cron later finds a different
cheapest flight. They can return to the pinned flight from a `/favorites`
list.

## Source files to read first

- `design-handoff/v2/_tokens.jsx` — T tokens
- `design-handoff/v2/components.jsx` — primitives (Button, Field, Tag, AirlineMark…)
- `design-handoff/v2/app_components.jsx` — FlightCard (the row this star will sit on), WatchlistRow
- `design-handoff/v2/usage.jsx` — do / don't rules
- `design-handoff/v2/foundations.jsx::Iconography` — phosphor-style outlines, 1.6px stroke at 24px

## What's needed — TWO related additions

### Part 1 — `StarButton`
A small icon button that fits inside `FlightCard`'s `actions` slot.
Two states:
- **Unstarred** — outline star icon, ink-muted color, transparent background.
- **Starred** — filled star, primary color (`T.primary`), or a primary-soft
  background with a primary-fill star — your visual call.

Small enough to sit at 32×32 alongside the price column without crowding.
Tap to toggle.

### Part 2 — `FavoriteRow`
A row pattern for `/favorites` showing a previously-starred flight. Looks
*like* `FlightCard` but is a memorialized snapshot:
- The price doesn't change (it's the price at the moment of starring) —
  consider a small "frozen at" mono caption to communicate this.
- Optional user-written **label** (1 line, optional) — e.g.
  "morning ANA via NRT". Show in primary text size when present, hide
  the label slot entirely when absent.
- Relative "starred 3d ago" mono line.
- A "remove from favorites" affordance — either an unfilled star button
  on the right (parallel to FlightCard) or a small destructive ghost
  button. Your call — pick whichever doesn't add visual weight.

## Where it lands in the app

- **`StarButton`:** appears inside `FlightCard` via the `actions={...}`
  slot, on `/searches/[id]` (results list) and any other place flights are
  shown.
- **`FavoriteRow`:** lives at `/favorites`, listing all starred flights
  newest-first, no pagination.

## Hard constraints (from `usage.jsx`)

- **One orange action per screen.** This is the tricky one. A starred
  star is `T.primary` — but it indicates state, not a CTA. A list of 8
  rows where 6 are starred would mean 6 orange dots. That's NOT a
  violation of the "one orange action" rule because:
  - The orange star is a *status indicator*, not an action button.
  - The actual primary CTA on `/searches/[id]` is "Book on Skyscanner"
    or similar — that's the one orange.
  Make the starred star visually distinct from the orange `Track price`
  button so the eye doesn't confuse them. (One option: starred = `T.primary`
  fill but smaller / more icon-like; CTA = orange rectangle button.)
- Pair color with words — N/A for the star icon itself, but the
  `FavoriteRow` should still use Tags for any state info (e.g. "expired"
  if the depart date has passed, "cheaper now" if a fresher snapshot
  beats it).
- Density beats decoration — `FavoriteRow` should be roughly the same
  height as `FlightCard`. No big spacing.
- Numbers in Geist Mono with tabular figures.

## Product constraints (from `handoff.md` + favorites schema)

The DB row for a favorite has:
- `searchId` (nullable — can outlive its parent search)
- `label` (nullable — user note, max 120 chars)
- `totalInr`, `airline`, `flightNo` (nullable), `stops`
- `departDate`, `returnDate` (nullable)
- `origin`, `destination`
- `deepLink` (Skyscanner)
- `starredAt` (timestamp)

So `FavoriteRow` has all the same fields as `FlightCard` plus `label` +
`starredAt` and **doesn't** have a current-price comparison (that lives
in the parent search if any).

## Deliverable

Two new functions:

### In `design-handoff/v2/components.jsx`:
```js
// Part of "Buttons" or its own SubLabel block.
function StarButton({ starred, onToggle, size = 24 }) { ... }
```

Show three states side-by-side in the artboard:
- Unstarred
- Starred
- Hover (color or scale shift)

### In `design-handoff/v2/app_components.jsx`:
```js
function FavoriteRow({ from, to, depart, return_, airline, flightNo, price, label, starredAt, onRemove }) { ... }
```

Show three rows in the artboard:
1. With a label ("morning ANA via NRT")
2. Without a label (compact)
3. With a "stale" or "expired" Tag (depart date passed)

Wire into `_mount.jsx` if you create a new artboard or extend an existing
one (`favorites` artboard inside `03 · App components`).

## Quality bar

`FavoriteRow` should feel like FlightCard's quieter sibling — same
columnar structure (airline mark left, price right), same line height,
same tag placement. Someone glancing at `/favorites` should immediately
recognise the row pattern from `/searches/[id]`. The label, when
present, should sit in the place where `airline name` sits on
`FlightCard` — same typography slot, different content type.

The star button must work at touch-target size (≥ 32×32 hit area) even
if the icon is 24×24.

Don't invent a new "saved" Tag kind — the existing seven kinds
(neutral / good / warn / bad / primary / info / inverse) are enough.
