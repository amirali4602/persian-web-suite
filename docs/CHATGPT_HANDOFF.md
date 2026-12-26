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

## State at last update
- Repository: amirali4602/persian-web-suite; default branch main.
- Last observed main SHA before state/handoff update: 3fcfec570dbfc3771460d11819698b2d256bb154. Refresh it.
- Sprint 0 and Sprint 1 issues are #1 and #2.
- Root docs, five app READMEs, five per-app Figma handoff files, ADR, validation script, Node test and CI workflow are committed.
- Actual Figma files are NOT created or linked. Figma connector has been suggested but not confirmed connected; ask the user to connect it, then use it.
- CI passed on 6aa1ed81cffb7b35d48a2ce8bcab3a1018d417d3 (run 52006698160, including repo validation and Node test suite). Later commits added test/ADR/state updates; no run was returned for latest SHA 3fcfec570dbfc3771460d11819698b2d256bb154, so revalidate latest head.
- Runtime scaffolds are not implemented.
- No PR merge approval has been given.

## Next session
1. Inspect latest main SHA, open PRs/issues, branches and Actions.
2. Read README, PROJECT_STATE, SPRINT_STATUS, ROADMAP, ARCHITECTURE, ADR and this handoff.
3. Confirm Figma is connected. Create five distinct editable design files, add their real URLs to their respective app folders, and design key flows.
4. Get CI passing on exact current main SHA.
5. Close Sprint 0 only after all acceptance criteria pass.
6. Start Sprint 1 app-specific scaffolds.
7. At each checkpoint report exact SHAs, CI evidence, changed files, remaining work, manual acceptance steps and a copy-paste continuation prompt.
