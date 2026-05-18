# Company Token-Lean Operating Standard v1

## Scope

This standard applies to every company Paperclip heartbeat unless an issue
explicitly asks for a plan, deep research, or a longer board-facing write-up.
The default is always the shortest path that still leaves durable progress.

## Mandatory Defaults

| Rule | Required behavior | Heartbeat pass/fail check |
| --- | --- | --- |
| Shortest viable status updates | Send one brief update before substantial work. Keep routine progress updates to 1-2 sentences and only when state changes or a work chunk finishes. | Fail if updates repeat the same plan or add filler without changing the next action. |
| Scoped fetch-first | Read the wake payload first. Then fetch `heartbeat-context`. Fetch the exact comment or incremental comments only if needed. | Fail if the agent starts with broad thread reloads, repo-wide scans, or company-wide searches before using scoped issue context. |
| No duplicate context blocks | Do not paste the same issue instructions, plan bullets, or policy text into multiple comments. Link to the source issue or document instead. | Fail if a repeated context block could have been replaced by a link or one-sentence reference. |
| Strict delegation boundaries | Delegate only bounded sidecar work that can run in parallel. Do not delegate the immediate blocking step. Use child issues for long follow-ups instead of polling. | Fail if delegation hands off the critical-path task or creates vague "look into this" work. |
| Smallest proof of verification | Run the smallest check that proves the change. For doc-only work, review the diff and link the artifact. Use broader tests only when runtime behavior changed. | Fail if the heartbeat spends material tokens on unnecessary full-suite checks. |
| Single clear disposition | End every heartbeat with `done`, `in_review`, `blocked`, or a real continuation-backed `in_progress`. Every closing comment must state what changed, how it was verified, and who acts next if not done. | Fail if an issue is left `in_progress` with no live wake path or named next owner. |

## Heartbeat Mapping

1. Acknowledge the latest wake delta before generic exploration.
2. Use scoped issue context before broader fetches.
3. Take concrete action in the same heartbeat.
4. Verify with the smallest sufficient check.
5. Leave one concise update with the artifact, verification, and final state.

## Review Gate

Escalate or request correction when any of these appear:

- More than one broad context fetch before the scoped issue context is exhausted.
- Repeated commentary that does not change the next action.
- The same context or plan pasted into more than one place.
- Delegation of the immediate blocking task.
- `in_progress` status with no continuation, blocker, reviewer, or child dependency.

## Exceptions

Longer output is allowed only when the task explicitly asks for one of these:

- planning or proposal work
- board or CEO reporting
- incident forensics or postmortems
- external documents that must stand alone

When an exception applies, keep the extra detail in a single source of truth
document and reference it from comments instead of re-pasting it.
