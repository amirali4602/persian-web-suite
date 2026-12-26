# Contributing

1. Read the architecture and target app README.
2. Create a focused branch, e.g. `feature/restaurant/menu-catalog`.
3. Keep changes app-local except generic infrastructure.
4. Add/update tests and documentation with behavior changes.
5. Update PROJECT_STATE, SPRINT_STATUS and CHATGPT_HANDOFF after each completed task.
6. Open a PR with scope, screenshots, test evidence, Figma reference and manual acceptance steps.
7. Verify CI against the exact PR head SHA.
8. Do not merge until the owner explicitly approves.

## Design process
Every app has a separate Figma file and project-local handoff at `apps/<app>/design/figma/README.md`. Define brand, user flows, responsive layouts, typography, colors, components and RTL behavior independently. Include Figma links/screenshots in UI PRs. Avoid shared visual templates.
