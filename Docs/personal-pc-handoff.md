# Personal PC continuation guide

> Use this doc when you sit down at your personal PC to take JapTrack from
> "code shipped" to "deployed and ringing your phone with deal alerts."
> The code-side build is finished; what's left is account signups, env
> wiring, and one Vercel deploy.

---

## TL;DR — the path

1. Install prereqs on your PC (Node 22, git, openssl) — once.
2. `git clone` the repo.
3. Sign up for the 4 services: Neon, Amadeus, Resend, Telegram BotFather.
4. Build `.env.local` from the credentials they hand back.
5. `npm install`, `npm run db:push`, `npm run dev`.
6. Log in, create one search, manually trigger the first poll, see your
   dashboard populate.
7. Push to GitHub (already done if you got this from the GitHub repo).
8. Vercel: import the repo, paste env vars, deploy.
9. GitHub: add 2 secrets (`DEPLOY_URL`, `CRON_SECRET`).
10. Run the GH Actions workflow once. Confirm production populates.

Realistic time, first time through: ~45 min total. Most of it is waiting
on Neon to provision and verifying email for Resend.

---

## 0. Prereqs on your PC

Open a terminal. Check what you have:

```bash
node --version    # need v18 or newer; v22 is what's tested
npm --version     # ships with node
git --version     # any recent
openssl version   # any recent (used to generate secrets)
```

Anything missing:

- **Mac**: `brew install node git`. macOS already has openssl.
- **Windows**: install [Node.js LTS](https://nodejs.org/) (includes npm)
  and [Git for Windows](https://git-scm.com/). openssl ships with Git
  Bash (the terminal you got with Git for Windows).
- **Linux**: `sudo apt install nodejs npm git openssl` (Debian/Ubuntu)
  or your distro's equivalent.

You also need a code editor. Anything works — VS Code is the easiest if
you're new (handles `.env.local` editing well, has a built-in terminal).

---

## 1. Get the code

```bash
cd ~/Desktop                       # or wherever you want it
git clone https://github.com/nischalmasand/Flight-price-tracker.git
cd Flight-price-tracker
npm install                         # ~1 minute, downloads ~210 packages
```

If `git clone` fails with "Permission denied" or asks for credentials —
the repo is public, no auth needed. Make sure the URL is right.

`npm install` will print a few `npm warn deprecated` lines about
sub-dependencies. Ignore them; the build still works.

---

## 2. Sign up for the 4 services

Open all four in browser tabs. Do them in any order.

### a) Neon (database)

1. Go to https://neon.tech → "Sign up". Use whatever email is fine.
2. Once in, click **Create new project**. Defaults are fine. Name it
   `flight-price-tracker`. Region: pick the one closest to you (Mumbai
   if available, else Singapore).
3. After it provisions (~10s), look at the **Connection string** panel
   on the project dashboard. Copy the full connection string, which
   looks like:
   ```
   postgres://username:password@ep-xxxx-xxxx.region.neon.tech/dbname?sslmode=require
   ```
4. **Save this** — it goes into `DATABASE_URL`.

Free tier is 0.5 GB. We're nowhere near that.

### b) Travelpayouts (flight data API)

> Note: the original handoff specified Amadeus Self-Service, but
> Amadeus closed new-developer signups in early 2026. Travelpayouts
> is the default replacement — same data sources behind the scenes
> (Aviasales / Wingie / Flightnetwork), open signup, INR-native, no
> per-call rate-limit hassles. The Amadeus fetcher stays in the
> codebase via the `FLIGHT_PROVIDER` env flag for if/when they reopen.

1. Go to https://www.travelpayouts.com/ → **Become a Partner** →
   sign up with whatever email.
2. Verify email.
3. Dashboard → **Tools** → **API access** → copy your **API token**
   (sometimes called "marker"). It's a 32-character hex string.
4. **Save this** — it goes into `TRAVELPAYOUTS_TOKEN`.

Trade-off vs. a live search API: Travelpayouts returns *recently
observed* prices, not real-time queries. The cache is hours-stale
at worst, which is fine for a 6h-polling tracker — alerts on
threshold / new low / drop-pct still fire correctly because we're
comparing snapshots over time, not hunting for current bookable
fares from the API itself. The "Book on Skyscanner" deep-link
takes you to a fresh search anyway.

### c) Resend (email alerts)

1. Go to https://resend.com → "Sign up". Verify email.
2. Dashboard → **API Keys** → **Create API Key**. Name it "JapTrack",
   permission: "Sending access". Copy the key (starts with `re_…`).
3. **Save this** — it goes into `RESEND_API_KEY`.
4. **Sender setup:** for testing, you can send from
   `onboarding@resend.dev` (their default test domain). That's the
   easiest path. Use that for `ALERT_EMAIL_FROM`.
5. To send from your own domain later: dashboard → **Domains** →
   **Add Domain** → follow the DNS instructions. Skip this for now.
6. `ALERT_EMAIL_TO` is just your email — whatever you want alerts to
   land at.

### d) Telegram bot

1. Open Telegram (mobile or desktop).
2. Search for `@BotFather` and start a chat.
3. Send `/newbot`. Pick a name and a username (the username must end
   in `bot`, e.g. `nischal_japtrack_bot`).
4. BotFather sends you a token like `8123456789:AaBbCc...`. Copy it.
5. **Save this** — it goes into `TELEGRAM_BOT_TOKEN`.
6. Now you need your `TELEGRAM_CHAT_ID`:
   - Search for your new bot's username in Telegram.
   - Click "Start" or send any message (e.g. "hi").
   - In a browser, go to:
     ```
     https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates
     ```
     (Replace `<YOUR_TOKEN>` with the token from step 4.)
   - You'll see a JSON response. Find `"chat": { "id": <some number>, ... }`.
   - Copy that number. **Save this** — it goes into `TELEGRAM_CHAT_ID`.

If `getUpdates` returns an empty `result: []`, you didn't actually send
the bot a message. Send one in the Telegram chat with the bot, then
refresh the URL.

---

## 3. Generate the two random secrets locally

In your terminal (still inside the project folder):

```bash
openssl rand -hex 32
# copy the output → AUTH_COOKIE_SECRET

openssl rand -hex 24
# copy the output → CRON_SECRET
```

Both are just long random hex strings. Save them somewhere temporary
(a sticky note's fine — they're not master secrets, just per-deploy).

---

## 4. Build `.env.local`

```bash
cp .env.example .env.local
```

Open `.env.local` in your editor. Fill in each variable from what you
collected above. Final shape (with placeholders — replace with your
actual values):

```
DATABASE_URL=postgres://username:password@ep-xxxx.region.neon.tech/dbname?sslmode=require
TRAVELPAYOUTS_TOKEN=your_32_char_marker
RESEND_API_KEY=re_your_resend_key
ALERT_EMAIL_FROM=onboarding@resend.dev
ALERT_EMAIL_TO=you@example.com
TELEGRAM_BOT_TOKEN=8123456789:AaBb...
TELEGRAM_CHAT_ID=123456789
DASHBOARD_PASSWORD=pick-something-memorable
AUTH_COOKIE_SECRET=64-hex-chars-from-openssl
CRON_SECRET=48-hex-chars-from-openssl
```

Save the file. **Never commit `.env.local`** — it's already in
`.gitignore`, but worth knowing.

---

## 5. Push the schema to Neon

```bash
npm run db:push
```

This creates 5 tables in your Neon database:
`searches`, `price_snapshots`, `alerts`, `favorite_flights`,
`deal_posts`. Output ends with `Pushed`. If it errors with
"Cannot connect", double-check `DATABASE_URL` (paste it again — easy to
truncate at copy-paste).

---

## 6. Local smoke test

```bash
npm run dev
```

Should print `Local: http://localhost:3000` after ~2 seconds.

In a browser, visit http://localhost:3000:

1. You'll get redirected to `/login`.
2. Enter your `DASHBOARD_PASSWORD`.
3. Land on the dashboard with `Watching · 0`.
4. Click **+ New search**, fill the form (label "BLR → Tokyo", trip
   round trip, destinations NRT + HND, dates ~30 days out, default
   threshold). Submit.
5. You should land on `/searches/[id]` with a "Tracking…" placeholder
   (no snapshot yet).

Now manually trigger the first poll. In a **second terminal** (leave
the dev server running):

```bash
# Replace <CRON_SECRET> with the value from .env.local
curl -X POST http://localhost:3000/api/cron/poll \
  -H "x-cron-secret: <CRON_SECRET>"
```

Expected output: a JSON blob ending with `"snapshots": 1` (or however
many destinations the search has) and `"feeds": { "inserted": 25 }` or
similar.

This call may take 20–60s — Amadeus is slow on cold token requests.

Refresh the dashboard at `http://localhost:3000`. The search should now
show a price + a sparkline. Click into it for the detail view, the
`PriceChart` and the FlightCard with the **Book on Skyscanner** link.

You should also receive:
- An email to your `ALERT_EMAIL_TO` (only if the price hit your
  threshold or set a new low — first poll always sets a new low, so yes)
- A Telegram message in your bot's DM thread

If neither alert fires: the price genuinely didn't trigger any rule
(threshold not hit, only one snapshot so no drop-pct possible, and a
single snapshot also can't be "lower than all priors" because there are
no priors). Set a tighter threshold in `/searches/[id]` (Pause → Edit
later) or just wait for the next 6h cron tick.

---

## 7. Deploy to Vercel

1. Go to https://vercel.com → "Sign up" (or log in). Use **Continue
   with GitHub** — it'll save you wiring later.
2. Dashboard → **Add New** → **Project**.
3. **Import Git Repository** — pick `nischalmasand/Flight-price-tracker`.
   If it doesn't show up, click **Adjust GitHub App Permissions** and
   grant access to that specific repo.
4. **Configure Project**:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: leave blank
   - **Environment Variables**: paste each one from your `.env.local`.
     Click **Add** for each. (Yes, all 12 — the same set you have
     locally.)
5. Click **Deploy**. Build takes ~90s.
6. Once green, click the deployment URL (e.g.
   `https://flight-price-tracker.vercel.app`). Test login on the
   production URL.

Leave the URL open — you need it in the next step.

---

## 8. GitHub Actions secrets

The cron workflow needs to know your Vercel URL and the cron secret.

1. Go to https://github.com/nischalmasand/Flight-price-tracker/settings/secrets/actions
2. Click **New repository secret**, add:
   - Name: `DEPLOY_URL` · Value: your Vercel URL (without trailing `/`,
     e.g. `https://flight-price-tracker.vercel.app`)
3. **New repository secret** again:
   - Name: `CRON_SECRET` · Value: the same string you put in
     `.env.local` and on Vercel.

---

## 9. Trigger the production cron once

1. Go to https://github.com/nischalmasand/Flight-price-tracker/actions
2. Click **Poll flight prices & feeds** in the left sidebar.
3. Click **Run workflow** → **Run workflow** (green button).
4. Wait ~30s for the run to complete (it'll show ✅ when done).
5. Click into the run, expand the `POST /api/cron/poll` step. Should
   end with `OK` and a JSON body.
6. Visit your Vercel URL. The dashboard should show the price you
   tracked.

From now on the workflow runs automatically every 6 hours. You can
inspect any run from the **Actions** tab.

---

## 10. Done. What you've built

You now have a fully personal, free-tier, self-hosted flight tracker:

- Polls Amadeus every 6h for cheapest fares on any route you save
- Logs price history; calculates trends
- Pings you on email + Telegram on threshold / new low / big drop
- Ingests deal posts from 28 RSS sources, tags Japan-relevant
- Lets you star specific offers as "frozen" favorites

To watch a new route, hit **+ New search** on the dashboard.
To stop watching, **Pause tracking** or **Delete** on the detail page.

---

## Troubleshooting

**`npm run dev` fails with `next: command not found`.**
You forgot `npm install`. Run it.

**Login fails with "wrong password" but you typed the right one.**
You edited `.env.local` while `npm run dev` was running. Next.js
doesn't hot-reload env. Stop the dev server (Ctrl-C) and `npm run dev`
again.

**Production /api/cron/poll returns 403 from the GH Action.**
The `CRON_SECRET` in GH Actions doesn't match Vercel's. Update one or
the other so they're identical. Re-run the workflow.

**Production /api/cron/poll returns 500.**
The Vercel function logs will say why. Most common: Amadeus credentials
wrong, or `DATABASE_URL` not set (check Vercel env vars). Vercel
project → Logs.

**Telegram alert never lands.**
You created the bot but never DM'd it. Send your bot any message in
Telegram, then re-trigger the cron. Telegram won't deliver until the
user has initiated the conversation.

**Email alert never lands.**
- Check spam folder.
- Confirm `ALERT_EMAIL_FROM` is verified on Resend (or you're using
  `onboarding@resend.dev`).
- Resend dashboard → Logs — every send attempt is logged with the
  error reason.

**Lockfile warning at build time.**
Already silenced via `outputFileTracingRoot` in `next.config.ts`. If it
returns, you have a stray `package-lock.json` in a parent folder.

**Dev server crashes mid-session with `Cannot find module ./XXX.js`.**
You ran `npm run build` while `next dev` was up. The production build
clobbered `.next/`. Fix:
```bash
# stop dev (Ctrl-C), then:
rm -rf .next
npm run dev
```

**Want to reset your password.**
Update `DASHBOARD_PASSWORD` in Vercel env vars → redeploy. Also rotate
`AUTH_COOKIE_SECRET` if you want to invalidate any existing JWT
cookies (default expiry 30 days otherwise).

---

## When something seems wrong but you're not sure

Things to check, in order:
1. **Vercel deployment logs** — anything red?
2. **Vercel function logs** for `/api/cron/poll` after a run.
3. **GH Actions run log** — click into a recent run.
4. **Browser devtools network tab** when clicking around in production.
5. **Neon dashboard** — confirm rows exist in `searches`,
   `price_snapshots`, `deal_posts`.
6. Open this conversation back up and paste the error. We'll figure it
   out.

---

## What's NOT in v1 (intentional)

Per the original handoff, these are out of scope for the first version:

- Multi-user accounts / sign-up — single shared password is by design
- OAuth / social login
- True flexible-date scanning (3-day strides through the depart
  window) — current uses midpoint
- In-app booking / payment — we deep-link to Skyscanner
- ML price prediction
- Web push notifications to the browser
- Indian-OTA scraping — Skyscanner aggregates most already

If any of these become important, they're additive — file under v1.1+
and we can plan when you're ready.
