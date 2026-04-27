# JapTrack — BLR → Japan flight tracker

Personal flight-price tracker. Polls Amadeus every 6h via a GitHub Actions
cron, persists snapshots to Neon Postgres, alerts via email + Telegram on
threshold / new-low / drop-pct, and ingests deal posts from a curated RSS
feed of airlines, OTAs, aviation blogs, and Reddit.

Single-user. Shared password. Mobile-first. Built on the Sunrise Utility
design system in [`design-handoff/v2/`](design-handoff/v2).

---

## What it does

1. **Track** — every 6 h a GH Action POSTs `/api/cron/poll`, which fans
   out across each saved search's destinations (`p-limit(4)`), records
   the cheapest offer, and runs alert rules.
2. **Alert** — three reasons fire alerts: hit your threshold INR, set a
   new all-time low for that search, or drop ≥X% below the 7-day mean.
   Email (Resend) + Telegram, deduped per `(search, channel, reason)` for
   24 h.
3. **Surface offers** — `/offers` shows curated RSS items tagged
   `japan` / `blr` / `deal` from 28 sources (Reddit, airlines, OTAs,
   aviation blogs, news, Nitter).
4. **Help book** — every snapshot carries a Skyscanner deep-link in INR;
   `/searches/[id]` also links Google Flights / Kayak / Goibibo /
   MakeMyTrip / EaseMyTrip.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15.5 App Router (TypeScript) |
| UI | Tailwind 3 + custom Sunrise Utility tokens |
| Fonts | Archivo + Geist Mono (`next/font/google`) |
| DB | Neon Postgres (serverless, free 0.5 GB) |
| ORM | Drizzle |
| Flight data | Travelpayouts (default) — pluggable via `IFlightFetcher`. Amadeus fetcher stays in tree for if/when their signup reopens. |
| Cron | GitHub Actions every 6 h → `/api/cron/poll` |
| Alerts | Resend (email) + Telegram Bot API |
| Auth | Single shared password → JWT cookie via `jose` HS256 |
| RSS | `rss-parser` + `p-limit` |
| Validation | `zod` |

---

## Quick start

```bash
git clone https://github.com/nischalmasand/Flight-price-tracker.git
cd Flight-price-tracker
npm install
cp .env.example .env.local      # fill in values — see below
npm run db:push                 # creates 5 tables in Neon
npm run dev                     # http://localhost:3000
```

Then:

1. Open `http://localhost:3000` → redirected to `/login`.
2. Enter your `DASHBOARD_PASSWORD`.
3. Create a search at `/searches/new`.
4. Trigger the first poll manually:
   ```bash
   curl -X POST http://localhost:3000/api/cron/poll \
     -H "x-cron-secret: $CRON_SECRET"
   ```
5. Refresh `/` — you should see your first snapshot with a sparkline.

---

## Env vars

Copy `.env.example` → `.env.local` and fill in:

| Var | Where to get it |
|---|---|
| `DATABASE_URL` | Neon project connection string (`postgres://…?sslmode=require`) |
| `TRAVELPAYOUTS_TOKEN` | https://www.travelpayouts.com/ → Tools → API access |
| `FLIGHT_PROVIDER` | Optional; `travelpayouts` (default) or `amadeus` |
| `AMADEUS_CLIENT_ID` / `AMADEUS_CLIENT_SECRET` / `AMADEUS_ENV` | Optional; only needed if `FLIGHT_PROVIDER=amadeus`. Signups closed early 2026. |
| `RESEND_API_KEY` | https://resend.com → API Keys |
| `ALERT_EMAIL_FROM` | Verified sender on your Resend domain |
| `ALERT_EMAIL_TO` | Where alerts land |
| `TELEGRAM_BOT_TOKEN` | `@BotFather` → `/newbot` |
| `TELEGRAM_CHAT_ID` | Send your bot a message, GET `https://api.telegram.org/bot<TOKEN>/getUpdates`, copy `chat.id` |
| `DASHBOARD_PASSWORD` | Anything you'll remember |
| `AUTH_COOKIE_SECRET` | `openssl rand -hex 32` (≥ 32 chars) |
| `CRON_SECRET` | `openssl rand -hex 24` |

---

## Routes

| Route | What it does |
|---|---|
| `/login` | Single password field. Posts to `/api/login`, sets a 30-day jose cookie. |
| `/` | Dashboard. List of saved searches as `WatchlistRow`s with sparklines and inferred tags. |
| `/searches/new` | Create form. Label, trip type, destinations, depart/return windows, cabin, pax, optional threshold. |
| `/searches/[id]` | Detail. Current cheapest hero, FlightCard with Skyscanner deep-link, PriceChart with 7D/30D/90D/1Y range tabs, lowest/avg/highest stats, Pause/Resume + Delete. |
| `/favorites` | Pinned offers — frozen at the price you starred them. |
| `/offers` | Curated RSS deal feed with All / Japan-relevant filter. |
| `/api/cron/poll` | GitHub Actions hits this every 6 h. Public path; protected by `x-cron-secret` (or `Authorization: Bearer`). |
| `/api/login` | POST set cookie / DELETE clear. |
| `/api/lookup` | On-demand cheapest search. |
| `/api/searches` `/[id]` | CRUD for saved searches. |
| `/api/favorites` `/[id]` | CRUD for starred flights. |

Everything except `/login`, `/api/login`, `/api/cron/poll`, `/_next/*`,
and `/favicon.ico` is gated by middleware.

---

## Deploy

1. Push to GitHub.
2. **Vercel** → Import Project → paste **all** env vars from above.
3. **GitHub** → repo → Settings → Secrets and variables → Actions → add:
   - `DEPLOY_URL` — your Vercel URL (e.g. `https://flight-price-tracker.vercel.app`)
   - `CRON_SECRET` — same value as on Vercel
4. **Neon** → if you haven't yet, run `npm run db:push` locally with your
   `DATABASE_URL` set, to create the 5 tables. (You can also do this
   from a Vercel preview deployment.)
5. Trigger Actions → **Poll flight prices & feeds** → Run workflow once.
6. Confirm `/` populates within ~1 min.

`vercel.json` keeps a daily cron as a free fallback in case the GH Action
ever fails.

---

## Architecture notes (don't skip)

These are real footguns the codebase already works around — be careful
not to undo them.

1. **Lazy DB init** — `lib/db/client.ts` uses a `Proxy` that defers
   `neon()` until first query. Neon's driver validates the URL eagerly
   and would throw at module-load, breaking `next build` whenever
   `DATABASE_URL` is unset.
2. **Login Suspense** — `app/login/page.tsx` wraps `LoginForm` (which
   uses `useSearchParams`) in `<Suspense>`. Required by Next 15 for
   static export.
3. **Cron route auth** — `/api/cron/poll` accepts BOTH `x-cron-secret`
   header (used by the GH Action) AND `Authorization: Bearer` (Vercel
   cron auto-adds this when `CRON_SECRET` is set on the project). Same
   secret value.
4. **Drizzle text array defaults** — Postgres `text[]` columns use
   `.array().notNull().default([] as unknown as string[])`. Drizzle
   typing requires the cast.
5. **Amadeus rate limits** — dev tier is ~10 req/s. Per-search
   destination fan-out is `p-limit(4)`. One call per Japan airport per
   search per cron run.
6. **Flexible dates** — for v1 the cron uses the midpoint of the
   `[departFrom, departTo]` window. Walking the window in 3-day strides
   is a future enhancement (see [`handoff.md`](handoff.md) §9).
7. **Alert dedupe** — `lib/alerts/dispatch.ts` blocks re-sending the
   same `(search, channel, reason)` within 24 h.
8. **Indian-OTA URLs** — Goibibo / MakeMyTrip / EaseMyTrip URL formats
   are undocumented. They may need updating periodically.
9. **Nitter** — most public Nitter mirrors are unreliable. The fetcher
   uses `Promise.allSettled` so one dead source can't kill the cron run.

---

## Folder map

```
app/
  login/                       Login form (Suspense-wrapped)
  page.tsx                     Dashboard at /
  searches/
    new/                       Create form
    [id]/                      Detail w/ chart + actions
  favorites/                   Starred offers
  offers/                      RSS deal feed
  api/
    login/                     POST/DELETE
    lookup/                    POST
    searches/                  GET/POST + [id]/GET PATCH DELETE
    favorites/                 GET/POST + [id]/GET DELETE
    cron/poll/                 GET/POST (cron)

components/
  Button/ Tag/ Card/ Field/ AirlineMark/    DS primitives (10)
  Sparkline/ SegmentedControl/ Stepper/
  Slider/ Phone/ StatusBar/ TabBar/
  FlightCard/ WatchlistRow/ PriceChart/      DS app components (5)
  ComparePanel/ ScreenHeader/

lib/
  db/                          Drizzle schema + lazy Proxy client
  fetchers/                    IFlightFetcher + Amadeus impl
  feeds/                       RSS sources + classifier + parser
  alerts/                      Rules + email + telegram + dispatcher
  auth.ts                      jose HS256 cookie helpers
  format.ts                    fmtInr, relTime, fmtDateRange, midpointDate
  japan-airports.ts            7 IATAs
  validation.ts                zod schemas
  booking-links.ts             Skyscanner / Google / Kayak / Goibibo / MMT / EMT
  data.ts                      Server-side accessors

design-handoff/
  v2/                          Sunrise Utility DS source (JSX, browser-loaded)
  requests/                    Briefs for follow-up DS additions

middleware.ts                  Password gate
.github/workflows/poll-cron.yml GH Actions cron every 6 h
vercel.json                    Daily cron fallback + maxDuration:60
drizzle.config.ts              postgres dialect, schema → ./lib/db/schema.ts
```

---

## Troubleshooting

**Lockfile warning at build time.**
Already silenced via `outputFileTracingRoot` in `next.config.ts`. If it
returns, you have a stray `package-lock.json` in a parent directory.

**Dev server crashes with "Cannot find module ./XXX.js" mid-session.**
You ran `npm run build` while `next dev` was still up. The production
build clobbered `.next/`. Fix:
```bash
pkill -f "next dev"
rm -rf .next
npm run dev
```

**Login fails with "wrong password" but you typed it correctly.**
Check that `DASHBOARD_PASSWORD` is actually set in `.env.local` (not
`.env.example`). Restart `npm run dev` after editing env files —
Next.js doesn't hot-reload env changes.

**Cron returns 403.**
The header doesn't match. Either the GH Actions secret is wrong, or
you're running locally and forgot the `-H "x-cron-secret: $CRON_SECRET"`
flag.

**Amadeus 401.**
Token expired and the cache mistimed. Re-trigger the cron — first call
re-fetches the token. If it still fails, your client id/secret is wrong
or you've hit the dev-tier rate limit (~10/s).

**Telegram alert never lands.**
Bot can't message you until you message the bot first. DM the bot once,
then `getUpdates` returns your `chat.id`.

**`/favorites` and `/offers` look unfinished.**
They are — stubs using existing primitives. The `FavoriteRow` and
`OfferRow` DS additions are in `design-handoff/requests/` waiting for a
follow-up Claude Design pass.

---

## Doing things with this repo

**Add a new component.** Read [`design-handoff/v2/_tokens.jsx`](design-handoff/v2/_tokens.jsx)
+ [`usage.jsx`](design-handoff/v2/usage.jsx) first. Then write a function
in `components.jsx` (primitives) or `app_components.jsx` (app components)
in the same inline-styled, `T.*`-token style. Then port to React +
Tailwind in `components/<Name>/index.tsx` using the `.btn-*`, `.field-*`,
`.tag-*`, `.card`, `.label-eyebrow` utility classes already in
`app/globals.css`.

**Add a new flight source** (Travelpayouts, Duffel). Implement
`IFlightFetcher` in `lib/fetchers/<name>.ts`, register in
`lib/fetchers/index.ts`. The cron route doesn't need to change.

**Reset password.** Update `DASHBOARD_PASSWORD` in Vercel env, redeploy.
The next login picks it up. Existing JWT cookies stay valid until they
expire (30 days) — to revoke, also rotate `AUTH_COOKIE_SECRET`.

**Out of scope for v1.** Multi-user accounts, OAuth, in-app booking,
ML price prediction, true flex-date scanning (3-day strides), Gmail
newsletter ingestion, web push.
