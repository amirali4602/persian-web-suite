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

## Known state
Initial README commit: bf30e737a6298aa2caf23c41f9e8cc53f350bb99. Sprint 0 in progress. Confirm live main SHA before changes. No app Figma links have been verified. No merge approval exists.

## Next session
1. Inspect main SHA, open PRs/issues, branches and latest Actions.
2. Read README, PROJECT_STATE, SPRINT_STATUS, ROADMAP, ARCHITECTURE and this file.
3. Verify all app readmes and Figma handoff folders.
4. Finish Sprint 0 gaps, create/verify CI and issues.
5. Start Sprint 1 app-specific scaffolds and five independent Figma designs.
6. Report exact SHAs, CI results, changed files, remaining work, manual acceptance steps and a copy-paste continuation prompt.
