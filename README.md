# Pact — Get Paid to Be Healthy

A consumer (employee) mobile app for the **Get Paid to Be Healthy** concept: employers
pay their people a small recurring bonus for keeping a health "pact" — a goal verified
automatically by the wearable they already own. Pact is the neutral layer in between —
it only ever sees *whether* a pact was kept, never raw health data.

Built from the vision memo and the MVP user-flow spec. This is the **employee-facing**
app (the spec also describes an employer dashboard and an internal engine, out of scope
here).

## Brand

**Pact.** The logo is a minimalist P built from two pieces — a dark-blue half and a
dark-green half meeting at a seam: two things coming together to form one, like a pact.
The app's accent is an emerald green with a blue→green signature gradient (rings, CTAs)
that echoes the mark.

Streaks are framed as **pacts**: "21 pacts kept", "9-pact streak", and a "keep your pact
this week" nudge that intensifies when you're falling behind.

## What's inside

- **Onboarding** — a wearable-ownership gate (with a dedicated *no-wearable* exit flow per
  the MVP spec), then connect a device (Apple Watch, Oura, WHOOP, Garmin, Fitbit — shown
  with their real brand logos), pick one metric, set a goal + payout cadence, see the reward.
- **Today** — live progress ring, the goal-hit / on-track state, this cycle's qualifying
  days with a 7-day bar chart, streak, and a standings teaser.
- **Earnings** — lifetime earned, available balance with cash-out, monthly chart, full
  payout history.
- **Standings** — company leaderboard with your rank highlighted, medals, and weekly
  rank deltas (the memo's social-accountability mechanic).
- **You** — lifetime stats, editable program (bottom sheet), connected device, and an
  explicit privacy/trust card.

The five metrics from the memo — daily steps, sleep consistency, Zone 2+ minutes,
resting HR / HRV, and active days — are all fully supported by a single metric engine,
so the Today screen renders coherently whichever one you choose.

## Stack

React + TypeScript + Vite, Framer Motion for animation. No backend — realistic mock
data lives in `src/data.ts`. Custom SVG icons, hand-built charts, dark "bold sport"
design system in `src/index.css`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

Designed mobile-first (best viewed at ~390–440px wide); on a wider screen it renders
inside a centered phone frame.

## Structure

```
src/
  App.tsx            app shell, tab routing, transitions
  data.ts            domain types + all mock data
  metricEngine.ts    turns a chosen metric+goal into the Today view model
  brand.tsx          Pact logo (two-tone P) + real wearable brand marks
  icons.tsx          custom line-icon set
  ui.tsx             CountUp, ProgressRing (blue→green), Avatar, StatusBar, Pressable
  Sheet.tsx          draggable bottom sheet
  Confetti.tsx       goal-hit celebration
  index.css          design system
  screens/           Onboarding, Today, Earnings, Standings, Profile
```
