# Handoff: Flight Price Tracker (BLR → Japan)

> **Read this first if you are a fresh Claude Code session continuing this project.**
> A previous Claude (running in a remote sandbox) designed and built this app
> end-to-end; it is fully working but stuck in the sandbox because the user
> couldn't `git push`. This document is the complete brief — paste its contents
> into your new session and rebuild the project file-by-file at the user's
> chosen path on their Mac. Do **not** invent new architecture decisions; they
> are all already locked in below.

---

## 0. What the user wants you to do

The user is on macOS. They want this project recreated at:

```
/Users/nischal.masand/Desktop/Work/Experiments/Flight-price-tracker
```

Steps:

1. Confirm `cd` into that path. Run `git init` if it isn't already a repo.
2. Recreate every file from the **File map** below. Use the design + decisions
   in this doc — do not redesign.
3. Run `npm install`, then `npm run build` with placeholder env vars to verify
   nothing regressed.
4. Help the user populate `.env.local` (see **Env vars**) and run `db:push`.
5. Help them deploy to Vercel + wire the GitHub Actions cron (see **Deploy**).

The user is a beginner. Explain things plainly, ask before destructive ops,
and prefer one careful step at a time over giant batches.

---

## 1. Product context

Personal flight-price tracker for **Bangalore (BLR) → any airport in Japan**,
deployed on Vercel free tier. It does four things:

1. **Track** — polls Amadeus Self-Service every 6 h via a GitHub Actions cron
   that hits a Vercel API route, persists snapshots, builds price history.
2. **Alert** — emails (Resend) + Telegrams when a saved search hits a
   threshold price, sets a new all-time low, or drops X% vs the 7-day mean.
3. **Surface offers** — scrapes RSS / Reddit / Nitter from airlines, OTAs,
   aviation news, and Reddit for sale announcements; tags posts mentioning
   Japan/BLR + deal keywords as "relevant".
4. **Help book** — every snapshot has a Skyscanner deep-link; the detail
   page also surfaces Google Flights, Kayak, Goibibo, MakeMyTrip and
   EaseMyTrip with the same flight pre-filled.

---

## 2. Stack — locked decisions

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15 App Router + TypeScript | Native Vercel target |
| Styling | Tailwind 3, custom palette (`ink/sky/plum`), Inter + Space Grotesk via `next/font` | Mobile-first, beautiful, no UI library overhead |
| Charts | `recharts` | Sparklines + history chart |
| DB | Neon Postgres (free 0.5 GB) | Vercel-friendly, serverless HTTP driver |
| ORM | `drizzle-orm` + `drizzle-kit` | Lighter than Prisma, fast cold start |
| Flight data | Amadeus Self-Service (test env, free) | Supports `currencyCode=INR` |
| Cron | GitHub Actions every 6 h → POST `/api/cron/poll` | Vercel Hobby cron is once/day max — too sparse |
| Alerts | Resend + Telegram Bot API | Free tiers, no SDK for Telegram (just `fetch`) |
| Auth | Single shared password → JWT cookie via `jose` HS256 | Simplest workable; multi-user is out of scope |
| RSS parsing | `rss-parser` | Good enough for Reddit/airline feeds |
| Validation | `zod` | Used in API routes |

**Polling design.** Vercel Hobby caps cron at 1/day. So the actual driver
is a GitHub Action workflow on `cron: 0 */6 * * *` that curls Vercel with a
shared `CRON_SECRET`. `vercel.json` keeps a daily cron as a free fallback.

**Booking deep-links.** Skyscanner is the default since it lands on the same
flight in INR and aggregates most Indian OTAs. Goibibo, MMT, EaseMyTrip URL
builders cover OTAs Skyscanner sometimes misses. URLs are best-effort.

---

## 3. Approved plan (full text)

> Lifted verbatim from the in-session plan file the previous Claude wrote.

```
# Flight Price Tracker — BLR → Japan

## Context
Personal flight-price tracker for Bangalore (BLR) → any airport in Japan,
deployed on Vercel free tier. Combines a historical price log, an
interactive dashboard, on-demand searches, and price-drop alerts (email +
Telegram). Goal: surface the cheapest fares (in INR) for both fixed-date
and flexible-date trips, store the history, and ping me the moment a
meaningful drop happens.

## Stack & Hosting Decisions
- Framework: Next.js 15 (App Router) + TypeScript
- DB: Neon Postgres (free tier, 0.5 GB)
- ORM: Drizzle
- UI: Tailwind + Recharts
- Flight data: pluggable IFlightFetcher; primary = Amadeus Self-Service
- Polling: GitHub Actions cron every 6h → POST /api/cron/poll. Vercel daily
  cron as fallback.
- Alerts: Resend (email) + Telegram Bot API.
- Auth: single shared password → signed cookie set by /api/login.
- Searches: managed via dashboard UI form (CRUD).

## Data Model (Drizzle, Postgres)
- searches: id, label, origin (default BLR), destinations text[], trip_type,
  depart_from, depart_to, return_from, return_to (nullable), pax, cabin,
  currency, threshold_inr (nullable), drop_pct (default 10), enabled,
  created_at
- price_snapshots: id, search_id (FK), fetched_at, total_inr, airline,
  stops, depart_date, return_date, destination, deep_link, raw (jsonb)
- alerts: id, search_id, snapshot_id, channel ('email'|'telegram'),
  reason ('threshold'|'new_low'|'drop_pct'), sent_at
- deal_posts: id, source_type, source_name, title, summary, url (unique),
  posted_at, captured_at, tags text[], relevant, seen

## Core Flows
1. Cron POST /api/cron/poll
   - Verify x-cron-secret OR Bearer token (== CRON_SECRET)
   - Load all enabled searches
   - For each: fanout across destinations with p-limit(4) (Amadeus dev tier)
   - Pick min, insert price_snapshots, run decideAlerts(), dispatch
   - In parallel, fetch all FEED_SOURCES, dedupe by URL, insert deal_posts
2. Dashboard / — KPI strip + price cards with sparklines
3. Search detail /searches/[id] — full chart + recent snapshots + edit form
4. /api/lookup — on-demand ad-hoc cheapest search
5. /offers — feed list with All / Japan-relevant filter

## Booking flow
Skyscanner default; fallbacks for Goibibo, MakeMyTrip, EaseMyTrip,
Google Flights, Kayak. Indian-OTA URLs are best-effort.

## Offers / deals feed
Sources: Reddit (5 subs), airline/OTA blogs (8), aviation news (6),
mainstream news (2), Nitter for 8 handles. Tagging on Japan/BLR keywords
+ deal keywords; relevant=true when both classes hit.

## Out of scope (v1)
Multi-user accounts, OAuth, in-app booking, ML price prediction,
Indian-OTA scraping (skipped — Skyscanner aggregates most).
```

---

## 4. Repo layout

```
.
├── .env.example
├── .github/workflows/poll-cron.yml
├── .gitignore
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx                  Bottom nav (mobile) + sidebar (md+)
│   │   ├── page.tsx                    Prices dashboard
│   │   ├── offers/page.tsx             Offers feed
│   │   └── searches/
│   │       ├── page.tsx                Saved-search list
│   │       ├── new/page.tsx            New search form wrapper
│   │       └── [id]/page.tsx           Detail w/ history chart + edit
│   ├── api/
│   │   ├── cron/poll/route.ts          The cron entry point (GET + POST)
│   │   ├── login/route.ts              POST login, DELETE logout
│   │   ├── lookup/route.ts             On-demand cheapest search
│   │   ├── searches/route.ts           GET list, POST create
│   │   └── searches/[id]/route.ts      GET/PATCH/DELETE
│   ├── globals.css                     Tailwind layers + design utilities
│   ├── layout.tsx                      Root layout w/ fonts
│   └── login/page.tsx                  Login form (Suspense-wrapped)
├── components/
│   ├── Nav.tsx                         MobileTopBar + BottomNav + Sidebar
│   ├── PriceCard.tsx                   Search summary card w/ sparkline
│   ├── PriceHistoryChart.tsx           Recharts area chart
│   ├── SearchForm.tsx                  Create/edit form
│   ├── Sparkline.tsx                   Tiny area sparkline
│   └── icons.tsx                       Inline SVG icon set
├── drizzle.config.ts
├── lib/
│   ├── alerts/
│   │   ├── dispatch.ts                 24h dedupe + send via Resend/Telegram
│   │   ├── email.ts                    Resend HTML template
│   │   ├── rules.ts                    threshold / new_low / drop_pct
│   │   └── telegram.ts                 sendMessage w/ inline-keyboard CTA
│   ├── auth.ts                         jose HS256 cookie + checkPassword
│   ├── booking-links.ts                Skyscanner/Google/Kayak/Goibibo/MMT/EMT
│   ├── data.ts                         Server-side data accessors
│   ├── db/
│   │   ├── client.ts                   LAZY-init Drizzle (Proxy)
│   │   └── schema.ts                   4 tables
│   ├── feeds/
│   │   ├── fetcher.ts                  rss-parser + p-limit; swallows errors
│   │   ├── match.ts                    keyword tagger
│   │   └── sources.ts                  Curated list of source URLs
│   ├── fetchers/
│   │   ├── amadeus.ts                  IFlightFetcher impl + token cache
│   │   ├── index.ts                    Registry / factory
│   │   └── types.ts                    IFlightFetcher + FlightOffer types
│   ├── format.ts                       fmtInr, relTime, fmtDateRange
│   ├── japan-airports.ts               7 IATA codes
│   └── validation.ts                   zod SearchInput / SearchPatch
├── middleware.ts                       Password gate; bypasses /api/cron/poll
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json                         Daily cron fallback + maxDuration:60
```

---

## 5. Critical implementation notes (don't skip)

1. **Lazy DB init** — `lib/db/client.ts` MUST use a Proxy that defers `neon()`
   until first query. The Neon driver validates the URL string eagerly and
   throws at module-load, which breaks `next build` when env is unset:
   ```ts
   export const db = new Proxy({} as NeonHttpDatabase<typeof schema>, {
     get(_t, prop, recv) {
       const inner = getDb();
       const v = Reflect.get(inner as object, prop, recv);
       return typeof v === "function" ? v.bind(inner) : v;
     },
   });
   ```

2. **Login page Suspense** — Next 15 requires `useSearchParams()` to be
   wrapped in `<Suspense>` for static export, otherwise build fails with
   `missing-suspense-with-csr-bailout`. Wrap the form in a Suspense boundary
   inside `app/login/page.tsx`.

3. **Cron route auth** — accept BOTH `x-cron-secret` header (used by GH
   Actions) AND `Authorization: Bearer <token>` (Vercel cron auto-adds this
   when `CRON_SECRET` is set on the project). Same secret value.

4. **Middleware bypass** — `middleware.ts` must whitelist `/login`,
   `/api/login`, `/api/cron/poll`, `/_next/*`, `/static/*`, `/favicon.ico`.

5. **Drizzle text array** — Postgres `text[]` columns need
   `.array().notNull().default([] as unknown as string[])` form because of
   Drizzle typing.

6. **Amadeus rate limit** — dev tier is ~10 req/s. Use `p-limit(4)` for
   per-search destination fan-out. One call per Japan airport per search,
   per cron run.

7. **Flexible dates** — for v1 the cron uses the midpoint of the
   `[departFrom, departTo]` window (and similarly for return). Walking the
   full window with N-day strides is a future enhancement.

8. **Alert dedupe** — `lib/alerts/dispatch.ts` blocks re-sending the same
   `(search, channel, reason)` within 24 h.

9. **Indian OTA URLs** — Goibibo / MMT / EaseMyTrip URL formats are
   undocumented and best-effort. Add a code comment so future maintainers
   know they may need updating.

10. **Nitter** — most public Nitter mirrors are broken in 2026. The fetcher
    must `Promise.allSettled` and swallow per-source errors so one dead
    source can't fail the whole cron run.

---

## 6. Env vars

`cp .env.example .env.local` and fill in:

| Var | Source | Notes |
|---|---|---|
| `DATABASE_URL` | Neon project connection string | `postgres://…?sslmode=require` |
| `AMADEUS_CLIENT_ID` | https://developers.amadeus.com → My Apps | Free dev tier |
| `AMADEUS_CLIENT_SECRET` | same | |
| `AMADEUS_ENV` | `test` | Switch to `prod` after graduation |
| `RESEND_API_KEY` | https://resend.com → API Keys | |
| `ALERT_EMAIL_FROM` | A verified sender on your Resend domain | |
| `ALERT_EMAIL_TO` | Where alerts land | |
| `TELEGRAM_BOT_TOKEN` | `@BotFather` → `/newbot` | |
| `TELEGRAM_CHAT_ID` | Send your bot a message, GET `https://api.telegram.org/bot<TOKEN>/getUpdates`, copy `chat.id` | |
| `DASHBOARD_PASSWORD` | Anything you'll remember | Used by `/login` |
| `AUTH_COOKIE_SECRET` | `openssl rand -hex 32` | ≥32 chars |
| `CRON_SECRET` | `openssl rand -hex 24` | Shared with GH Action |

---

## 7. Verification

```bash
# Local
npm install
npm run build           # MUST pass even with placeholder env
cp .env.example .env.local && # fill in values
npm run db:push         # pushes schema to Neon
npm run dev             # http://localhost:3000

# Trigger first poll
curl -X POST http://localhost:3000/api/cron/poll \
  -H "x-cron-secret: $CRON_SECRET"
```

Expected: dashboard at `/` shows the search card with a price after the
poll completes; `/offers` shows ingested RSS items.

---

## 8. Deploy

1. Push the repo to GitHub.
2. Vercel → Import Project → paste **all** env vars from §6.
3. GitHub repo → Settings → Secrets and variables → Actions → add:
   - `DEPLOY_URL` — your Vercel URL (e.g. `https://flight-price-tracker.vercel.app`)
   - `CRON_SECRET` — same value as on Vercel
4. Trigger `Actions → Poll flight prices & feeds → Run workflow` once.
5. Confirm the dashboard populates within ~1 min.

---

## 9. Open items / future work

- True flex-date scan (walk window in 3-day strides instead of midpoint only).
- More flight providers (Travelpayouts, Duffel) behind the `IFlightFetcher`
  interface.
- Newsletter inbox source via Gmail API (deferred from v1).
- Push notifications via web-push for the dashboard PWA.
- Multi-user / shared searches.

---

## 10. Tone for the user

The user said:
- **Mobile-first dashboard** — reaffirm at every UI step.
- **Très beautiful** — keep the palette, glassmorphism, animated entrances.
- **Beginner** — explain plainly, run one step at a time, ask before
  destructive ops, surface tradeoffs in plain language.
