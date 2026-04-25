# JapTrack Agents — Cheat Sheet

You have **4 project-scoped agents** at `.claude/agents/`. They work two ways:

- **Mode A — invoke inside an active Claude session.** Type `@<agent-name>` in chat, then your task. The main Claude routes to the subagent and reports back. Best for sequential work.
- **Mode B — launch a fresh terminal session per agent.** Open a new terminal, `cd` into the project, run `claude`, paste a prompt. Best for actually-parallel work since each session has its own context.

Quick reference:

| Agent | One-liner | Tools |
|---|---|---|
| `japtrack-engineer-1` | Builds React components, pages, API routes from the DS JSX source | Read, Write, Edit, Glob, Grep, Bash |
| `japtrack-engineer-2` | Same as engineer-1 — used in parallel for Component B / Route B | Read, Write, Edit, Glob, Grep, Bash |
| `japtrack-pm` | DS parity QA. Read-only. Flags drift between port and JSX source | Read, Glob, Grep |
| `claude-design-briefer` | Writes Claude Design session prompts when DS doesn't cover a UI need | Read, Write, Glob, Grep |

---

## When to use which

### `japtrack-engineer-1` / `-2`
**Use when:** you want a component, page, or API route built and verified.
**Trigger phrases:** "port the Button component", "build /searches/[id]", "wire the lookup API route".

**Spawn 2 in parallel only when** the two units are independent — e.g. Button + Tag (no shared logic), but NOT FlightCard + WatchlistRow (WatchlistRow probably reuses bits of FlightCard).

### `japtrack-pm`
**Use when:** an engineer just finished a port and you want it audited before commit.
**Trigger phrases:** "QA Button against the DS source", "check parity on FlightCard".
**Output:** P0/P1/P2 issue list with line refs. Read-only.

### `claude-design-briefer`
**Use when:** during a build, you (or an engineer) realise the DS doesn't have a component the app needs (login form, /offers row, empty state, error state for a specific surface).
**Trigger phrases:** "we need a login screen — write a Claude Design brief", "DS has no row pattern for /offers, brief it".
**Output:** A Markdown file in `design-handoff/requests/<slug>.md` you paste into a separate Claude session that has Claude Design tools.

---

## Mode A — Inside this session (sequential)

Type the agent name with `@` followed by your task:

```
@japtrack-engineer-1 port the Button component from
design-handoff/v2/components.jsx → components/Button/index.tsx.
All 5 variants × 3 sizes × all states. Run npm run build and report back.
```

```
@japtrack-pm audit components/Button/index.tsx against
design-handoff/v2/components.jsx::Buttons. Report P0 / P1 / P2.
```

```
@claude-design-briefer the DS has no login screen pattern. Write a brief
for a Claude Design session — the screen has a single password input + one
primary CTA, lives at /login, must obey Sunrise Utility rules.
```

---

## Mode B — New terminal sessions (truly parallel)

Open a new terminal window, then:

```bash
cd /Users/nischal.masand/Desktop/Work/Experiments/Flight-price-tracker
claude
```

Paste one of the prompts below as the **first message** of that session.

### B1 — Spin up engineer-1 to port a component

```
You are japtrack-engineer-1. Read .claude/agents/japtrack-engineer-1.md
for your full instructions.

Task: port <COMPONENT NAME> from design-handoff/v2/components.jsx
(or app_components.jsx) to components/<Name>/index.tsx as a React +
Tailwind component.

Required:
- All variants from the source
- All states (default + hover + focus + disabled + loading + error where applicable)
- Tokens via .btn-* / .field / .tag-* / .card / CSS vars only — no raw hex
- npm run build must pass
- Report back with file paths touched, tokens used, any DS gap discovered

Start now.
```

### B2 — Spin up engineer-2 to port a different component (run alongside B1)

```
You are japtrack-engineer-2. Read .claude/agents/japtrack-engineer-2.md
(which defers to engineer-1's instructions).

Task: port <DIFFERENT COMPONENT> from design-handoff/v2/components.jsx
(or app_components.jsx) to components/<Name>/index.tsx.

Engineer-1 is currently working on <OTHER COMPONENT> in a separate
session. Do not touch their files. Do not depend on their output —
if your task needs theirs, stop and tell me.

Same rules: all variants, all states, tokens only, npm run build must pass.

Start now.
```

### B3 — Spin up pm to audit a port

```
You are japtrack-pm. Read .claude/agents/japtrack-pm.md.

Audit the port:
- React: components/<Name>/index.tsx
- Source: design-handoff/v2/components.jsx::<FunctionName>

Output the P0/P1/P2 list per the agent definition. Read-only — do not edit.
```

### B4 — Spin up claude-design-briefer

```
You are claude-design-briefer. Read .claude/agents/claude-design-briefer.md.

The DS doesn't cover: <ONE-LINE UI NEED>.
Lands in: <ROUTE / WHERE>.

Read handoff.md + design-handoff/v2/_tokens.jsx + design-handoff/v2/usage.jsx
+ the relevant DS file, then write the brief to
design-handoff/requests/<short-name>.md per your template.
```

---

## Common scenarios — full walkthrough

### Scenario 1: Port Button + Tag in parallel, then QA both

1. **Open terminal A** → `cd ... && claude` → paste **B1** with `<COMPONENT NAME>` = `Button`.
2. **Open terminal B** → `cd ... && claude` → paste **B2** with `<DIFFERENT COMPONENT>` = `Tag`.
3. Wait for both to report back (each says "build green, file paths X/Y").
4. Back in your main session here → `@japtrack-pm audit components/Button/index.tsx against design-handoff/v2/components.jsx::Buttons` (then again for Tag).
5. If P0s, hand them to engineer-1 to fix; if clean, commit.

### Scenario 2: Build a screen and discover the DS doesn't cover the empty state

1. `@japtrack-engineer-1 build /offers using DS primitives — list of dealPosts as rows.`
2. Engineer reports: "Built basic. DS has no empty-state row pattern for the case where there are zero relevant deals — flagged."
3. `@claude-design-briefer write a brief for an /offers empty state, lands at /offers when zero deals match the relevant filter.`
4. Briefer writes `design-handoff/requests/offers-empty-state.md`.
5. You open a fresh Claude session in your design-system project, paste the brief, get back JSX, drop it into `design-handoff/v2/components.jsx`, then come back here and `@japtrack-engineer-1 wire the new EmptyOffers component into /offers`.

### Scenario 3: Just want to keep going sequentially (simplest)

Don't use parallel agents at all. Stay in this session, I drive. Agents are an optimisation; use them only when the parallel speedup is worth the orchestration cost.

---

## Tips

- **Pair engineer-1 + engineer-2 only for fully independent work.** Two ports of unrelated primitives = great. Two halves of one screen = bad (will collide).
- **Always run pm AFTER engineer, BEFORE commit.** Catches drift while it's cheap to fix.
- **Briefer is async.** It writes a file; you take that file to a separate Claude session that has Claude Design tools (Figma-aware). Don't try to make the briefer also design — it can't.
- **If you forget any of this**, just say "use my agents to <do thing>" and I'll route correctly.
