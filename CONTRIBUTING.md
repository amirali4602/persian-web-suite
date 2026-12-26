# Contributing

## Workflow
1. Refresh the live repository state and read `PROJECT_STATE.md`, `docs/CHATGPT_HANDOFF.md`, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md`, and `docs/SPRINT_STATUS.md`.
2. Work in a focused feature or documentation branch.
3. Keep all application code JavaScript; preserve each app's independent domain and visual identity.
4. Run relevant automated checks and verify GitHub Actions on the exact PR head SHA.
5. Update project state, sprint status, and handoff documentation before requesting review.
6. Never merge a pull request without explicit user approval.

## Required next-session prompt
Every assistant development session/sprint MUST finish with a complete copy-paste prompt for the next session. Save/update the prompt in `PROJECT_STATE.md` and `docs/CHATGPT_HANDOFF.md`. Include repository URL, exact verified main SHA, active branch/PR, completed work, changed files, exact CI run and result, Figma file links/status for all five apps, blockers, next tasks, manual acceptance requirements, and a reminder not to merge without approval. Do not provide a generic prompt or omit it because the sprint is incomplete.


## Full project context
Before contributing, read `docs/PROJECT_CONTEXT.md`. It is the durable reference for the five product scopes, per-app independence, stack constraints, RTL/accessibility, visual identities, Figma deliverables, sprint acceptance criteria and user workflow expectations. Keep it synchronized when project decisions materially change.
