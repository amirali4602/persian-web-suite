# Contributing

1. Read the architecture and target app README.
2. Create a focused branch, e.g. `feature/restaurant/menu-catalog`.
3. Keep changes app-local except generic infrastructure.
4. Add/update tests and documentation with behavior changes.
5. Update PROJECT_STATE, SPRINT_STATUS and CHATGPT_HANDOFF after each completed task.
6. Open a PR with scope, test evidence, Figma reference and manual acceptance steps when relevant.
7. Verify CI against the exact PR head SHA.
8. The user authorizes automatic merging only when the latest exact PR head has passing CI, review is clean, no unresolved review threads or material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge failing, stale, conflicted, draft or unverified work.

## Design process
Every app has a separate editable Figma file and project-local handoff at `apps/<app>/design/figma/README.md`. Define brand, user flows, responsive layouts, typography, colors, components and RTL behavior independently. Record only verified canonical URLs/keys. Inspect actual file contents before claiming design progress; do not create duplicates blindly. Avoid shared visual templates.

## Acceptance
Visual/manual acceptance is reserved for the late QA/polish sprint, when the user reviews all five apps together. Early implementation PRs are not blocked on visual acceptance.
