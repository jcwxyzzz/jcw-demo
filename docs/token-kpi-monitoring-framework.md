# Token KPI and 7-Day Monitoring Framework

## KPI definitions

### Tokens per completed issue

- Definition: sum of actual tokens spent in brief, execution, review, and rework
  for any issue that reaches `done`.
- Why it matters: this is the primary closeout efficiency number for standard
  issue work.
- Collection rule: record the total once at closeout instead of logging every
  prompt separately.

### Rework loops per issue

- Definition: every return from `review` back to `execution` counts as one loop.
- Why it matters: repeated review returns are the clearest signal that the work
  was not scoped or verified tightly enough.
- Collection rule: increment only when the state actually returns to execution.

### Comments per issue before done

- Definition: count human comments in the Paperclip issue thread before the
  issue reaches `done`.
- Why it matters: comment volume is a practical proxy for coordination overhead.
- Collection rule: exclude pure system transitions and automated status noise.

## Operating targets

- Tokens per completed issue: median at or below `1,500 tok` for standard work.
- Rework loops per issue: average at or below `1.0`.
- Comments per issue before done: average at or below `6`.

## 7-day monitoring cadence

1. Day 1: capture the last 7 days of closed issues and record closeout totals.
2. Day 2: tag over-baseline stages by leak source.
3. Day 3: count review-to-execution returns for active issues.
4. Day 4: count human comments on issues closed midweek.
5. Day 5: compare each metric against target and flag misses.
6. Day 6: recheck outliers after workflow changes.
7. Day 7: publish the compact summary for CEO/board reporting.

## Weekly report format

- KPI snapshot: current averages and medians.
- Top leaks: worst stages or issues above baseline.
- Exceptions: any issue above target for tokens, loops, or comments.
- Next action: one short action per exception class.
