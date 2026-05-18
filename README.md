## JCW-12 delegation playbook demo

This app renders the delegation template and clarification-cap rule for `JCW-12`.

The repo artifact for reuse in issue descriptions and comments lives at:

- `docs/delegation-template.md`

## Getting started

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` to review the delegation playbook page.

## Delegation rules

- Every handoff must include `Input`, `Output`, `Done`, `Owner`, and `ETA`.
- Clarifications are capped at one round.
- If one round is not enough, split the work into child tasks instead of extending the thread.

## Verification

```bash
npm run build
```
