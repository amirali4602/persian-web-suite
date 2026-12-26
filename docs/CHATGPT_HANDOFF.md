# ChatGPT Handoff

## Goal
Build five distinct Persian-first full-stack web apps in https://github.com/amirali4602/persian-web-suite.

## Non-negotiable constraints
- JavaScript only: React/Vite frontend and Node/Express backend; no TypeScript.
- PostgreSQL + Prisma; REST/OpenAPI; automated tests and GitHub Actions.
- Five independent product identities, domain models, UIs, design systems and tests.
- Each app MUST have its own editable Figma design file, with canonical link/status and handoff inside `apps/<app>/design/figma/README.md`. Never reuse one design file or a generic recolored template. Never claim a Figma exists until verified.
- Update persistent docs after every completed task.
- Never merge a PR without explicit user approval.
- Refresh live GitHub state and read current docs before continuing; do not rely on stale SHAs.

## Products
- restaurant / چاشنی: discovery, menu, reservation, ordering, kitchen operations.
- cafe / کافه‌نگار: QR menus, table ordering, modifiers, barista queue, loyalty.
- bookstore / کتاب‌خانه: catalog, authors, cart, reading lists, reviews, inventory.
- fashion / پوشاک: collections, variants, campaigns, cart and inventory.
- events / رویدادینو: discovery, seat/ticket booking, QR tickets and check-in.

## Stack
Node.js 22+, JavaScript ES modules, React + Vite, Express, PostgreSQL, Prisma, OpenAPI, Vitest, React Testing Library, Supertest, Playwright, ESLint, Prettier, Docker Compose.

## Current state at last update
- Repository: amirali4602/persian-web-suite; default branch main.
- Last observed main SHA before state/handoff updates: 6aa1ed81cffb7b35d48a2ce8bcab3a1018d417d3. Refresh current SHA.
- Sprint 0 in progress; issues #1 and #2 track Sprint 0 and Sprint 1.
- Root docs, app READMEs, five Figma handoff files, ADR, validation script, Node test and CI workflow are committed.
- Actual Figma files are NOT created or linked yet. Figma connector was suggested; verify connected status before using it.
- Last observed CI push run on SHA 6aa1ed81cffb7b35d48a2ce8bcab3a1018d417d3 was queued. Recheck on exact current main SHA.
- Runtime scaffolds are not implemented.
- No PR merge approval has been given.

## Next session procedure
1. Inspect repo main SHA, open PRs/issues, branches and latest Actions.
2. Read README, PROJECT_STATE, SPRINT_STATUS, ROADMAP, ARCHITECTURE, ADR and this handoff.
3. Check Figma connection. If connected, create five distinct editable design files, add their actual URLs to their respective app folders, and design the required flows. If not connected, tell the user the single action needed to connect Figma and continue independent engineering work.
4. Verify CI for exact current main SHA; repair failures.
5. Close Sprint 0 only after its acceptance criteria are met.
6. Start Sprint 1 app-specific foundations and five Figma designs.
7. At each checkpoint report exact SHAs, CI evidence, changed files, remaining work, manual acceptance steps and a copy-paste continuation prompt.
