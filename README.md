## JCW token KPI monitor

This app turns the earlier token-baseline idea into an operational KPI and
7-day monitoring framework for company-wide issue execution.

## What it tracks

- Tokens per completed issue
- Rework loops per issue
- Comments per issue before done
- Baseline versus actual token drift by lifecycle stage
- A 7-day monitoring cadence for CTO collection and CEO reporting

## Collection method

- `app/token-baselines.ts` keeps the sample issue dataset, KPI definitions, and
  7-day monitoring checkpoints.
- `app/page.tsx` renders the dashboard, weekly leak view, and reporting format.
- `docs/token-kpi-monitoring-framework.md` documents the operational rules and
  weekly reporting flow in plain language.

The intended operating path is lightweight:

1. Record stage token totals when an issue closes.
2. Count review-to-execution returns as rework loops.
3. Count human comments on the issue thread before done.
4. Roll those values into the weekly summary once per day during the 7-day loop.

## Getting started

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` to review the KPI monitor locally.

## Verification

```bash
npm run build
```
