# Claude Design — JapTrack DS extension request

## Context (do not change)

JapTrack is a personal flight-price tracker (Bangalore → Japan), built on
the **Sunrise Utility** design system: warm cream surfaces (`#fafaf7`),
brand orange `#e8541c`, Archivo + Geist Mono, tight radii (4 / 6 / 10 / 14 px),
warm orange-tinted shadows, **density beats decoration**, verbal-first
signals, "one orange action per screen".

The app is currently single-user (the owner). Auth is a single shared
password — no email/username, no signup, no social login, no "forgot
password" link. Out of scope per handoff §9.

## Source files to read first

- `design-handoff/v2/_tokens.jsx` — T tokens (colors, type, radii, shadows, motion)
- `design-handoff/v2/components.jsx` — primitives (Button, Field, Tag…)
- `design-handoff/v2/usage.jsx` — do / don't rules
- `design-handoff/v2/screens.jsx` — existing app screens to match the visual register

## What's needed

A **login screen** at `/login`. It is the first thing a user sees on the
deployed app — calm, focused, mobile-first. A single password field, a
primary CTA, and a small JapTrack name lockup with a one-line tagline.
On wrong password, the field flips to error state with a verbal helper.

This is not a marketing page. No hero gradients, no airline imagery, no
social buttons. Just enough to identify what you're logging into and let
you in.

## Where it lands in the app

- **Route:** `/login`
- **Renders alongside:** No tab bar (pre-auth — TabBar appears only after login).
- **Replaces / extends:** New addition. Currently `/login` returns 404; this
  fills the gap.

## Hard constraints (from `usage.jsx`)

- One orange action per screen (the "Unlock" CTA — nothing else can be `T.primary`).
- Numbers in Geist Mono with tabular figures (N/A here, but keep the rule).
- Pair color with verbal labels — error state needs a verbal helper, not just a red border.
- Density beats decoration — single column, vertical, no padding bloat.
- Cream wash for "cheapest", not orange flood (N/A here, just listed for context).

## Product constraints (from `handoff.md`)

- **Single shared password.** One field. Not email + password.
- No "Remember me" toggle (handled by 30-day JWT cookie at the API).
- No "Forgot password" link (single user; reset is via env var change on Vercel).
- Pre-fill should be empty; no autocomplete except `current-password`.

## Deliverable

A new function in `design-handoff/v2/screens.jsx` (or `screens_extra.jsx`):

```js
function ScreenLogin() {
  // returns the inline-styled JSX, exports to window
}
Object.assign(window, { ScreenLogin });
```

Wrapped in the existing `<Phone>` shell (already in `_tokens.jsx`) so it
shows up as a 420×860 artboard like the other screens.

Inside, structure a vertical column:

1. **Lockup** — JapTrack wordmark + a one-line tagline like
   "Japan flights, watched." (Or something better — feel free to write
   the copy.) Position: near the top third of the phone, centered or
   left-aligned, your call. Mono eyebrow above it ("PRIVATE BUILD" or similar)
   if it adds to the calm.

2. **Password field** — a `Field` (already a primitive) with the
   `field-label` "PASSWORD". Single `<input type="password">`. The field
   should auto-focus when the screen loads.

3. **Primary button** — full width on mobile, label "Unlock" (or your call —
   "Continue", "Open"). `T.primary` background.

4. **Error state variant** — show what happens when the password is wrong.
   `field-error` border + a one-line mono helper below in `T.bad`. Helper
   copy: "That password didn't work. Try again." (Or your phrasing.)

5. **(Optional)** A small footer line in mono / `T.inkMuted` saying
   something like "v1 · single-user build" so it's clear what this is.

Wire it into `_mount.jsx` as a new artboard inside the
`04 · Sample screens` section if you add a new screens function.

Two states required side by side or as toggleable variants:
- **Default** (empty field)
- **Error** (filled field + bad-state border + helper)

## Quality bar

The result should feel native to `screens.jsx::ScreenSearch` — same
typography hierarchy, same field styling, same button language. If your
solution introduces a new visual pattern (e.g. a card outline around the
form), make sure the same pattern would be welcome on other screens too.
Otherwise prefer plain stacked content over a "login card".

Don't invent new tokens. Don't introduce new shadow tiers. Don't add
checkboxes ("show password" etc.) unless you can argue strongly for it
in a comment.
