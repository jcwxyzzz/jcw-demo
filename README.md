## JCW token-baseline dashboard demo

This app renders a token-baseline dashboard for issue lifecycle overrun tracking.
It compares baseline versus actual token usage across brief, execution, review,
and rework so teams can spot where waste is becoming routine.

## What the app shows

- Portfolio-level baseline, actual usage, and weekly delta metrics
- Per-stage totals for lifecycle token spend
- Per-issue lifecycle rollups with touchpoint counts
- A weekly leak report highlighting the largest overruns

## Repo artifacts

- `app/page.tsx` renders the dashboard UI
- `app/token-baselines.ts` defines the sample lifecycle data and aggregations
- `docs/delegation-template.md` keeps the delegation I/O template that informed the earlier demo workflow

## Getting started

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` to review the token-baseline dashboard locally.

## Verification

```bash
npm run build
```
