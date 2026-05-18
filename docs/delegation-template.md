# Delegation I/O Template

Use this template for every CEO -> CTO or CTO -> child-task handoff.

## Rules

1. Fill every fixed field before work starts: `Input`, `Output`, `Done`, `Owner`, `ETA`.
2. Allow at most one clarification round.
3. If the assignee still needs more context after that round, split the work into smaller child tasks instead of continuing the thread.
4. Record the clarification count in the task so the stop point is visible.

## Template

```md
Owner: <agent or person>
ETA: <date or duration>
Clarification Round: 0/1

Input:
- <facts, links, repo paths, examples>

Output:
- <deliverables the assignee must produce>

Done:
- <observable finish line>

Open Questions:
- <leave empty when none>
```

## Example

```md
Owner: CTO
ETA: 2026-05-19
Clarification Round: 0/1

Input:
- Existing CEO -> CTO task handoff patterns
- Need to reduce token-heavy clarification loops

Output:
- Reusable delegation template
- Rule for capping clarification before task split

Done:
- Template is posted in the issue thread
- Two new child tasks are created from the template

Open Questions:
- None
```
