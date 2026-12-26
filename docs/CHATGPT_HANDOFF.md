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
- **Every assistant development session/sprint MUST end with a complete, ready-to-copy prompt for the next ChatGPT session.** This is a project deliverable, not an optional conversational extra.
- The continuation prompt MUST also be saved/updated in this repository, especially this file and `PROJECT_STATE.md`; include current main SHA, active branch/PR, completed work, exact CI evidence, blockers, next actions, Figma links/status, and approval constraints.

## Products
- restaurant / چاشنی: discovery, menu, reservation, ordering, kitchen operations.
- cafe / کافه‌نگار: QR menus, table ordering, modifiers, barista queue, loyalty.
- bookstore / کتاب‌خانه: catalog, authors, cart, reading lists, reviews, inventory.
- fashion / پوشاک: collections, variants, campaigns, cart and inventory.
- events / رویدادینو: discovery, seat/ticket booking, QR tickets and check-in.

## Stack
Node.js 22+, JavaScript ES modules, React + Vite, Express, PostgreSQL, Prisma, OpenAPI, Vitest, React Testing Library, Supertest, Playwright, ESLint, Prettier, Docker Compose.

## Active PR
- Documentation policy PR #3: https://github.com/amirali4602/persian-web-suite/pull/3
- Branch: `docs/continuation-prompt-and-figma-policy`; last known head at PR creation `4e76de4cd6e44f04a9d776eae7cbbc15771422cc`. Refresh current head and CI.
- Open, unmerged; explicit user approval is required before merge.

## State at last update
- Repository: amirali4602/persian-web-suite; default branch main.
- Last observed main SHA: 7f37b4b33f86a5c62c0b591ec24f98196bfb942b. Refresh it before any work.
- Sprint 0 and Sprint 1 issues are #1 and #2.
- Root docs, five app READMEs, five per-app Figma handoff files, ADR, validation script, Node test and CI workflow are committed.
- Figma is now connected to the authenticated account (Figma team: Amirali Mhdypr's team). Five dedicated design-file creation calls were made for the five app identities. However, canonical file URLs/keys were not surfaced in the returned tool output available to this session; verify each file in Figma and record its actual URL before claiming its design deliverable complete.
- CI passed on main SHA 7f37b4b33f86a5c62c0b591ec24f98196bfb942b (run 52006851671, conclusion success).
- Runtime scaffolds are not implemented.
- No PR merge approval has been given.

## Mandatory session closeout
At the end of EVERY session, even when work is partially complete:
1. Update `PROJECT_STATE.md`, this handoff, and `docs/SPRINT_STATUS.md` with verified current facts.
2. Provide the user a copy-paste continuation prompt that starts by refreshing live GitHub state and reading the source-of-truth docs.
3. Put that same continuation prompt (or an exact current prompt file referenced here) in the repository so the requirement survives a new chat.
4. Never invent SHA values, CI results, Figma URLs, or completion status.

## Next session procedure
1. Inspect latest main SHA, open PRs/issues, branches and Actions.
2. Read README, PROJECT_STATE, SPRINT_STATUS, ROADMAP, ARCHITECTURE, ADR and this handoff.
3. Verify the five created Figma files in the connected account; capture canonical URLs/keys and build distinct brand, IA, user-flow, desktop/mobile RTL, and design-system pages in each.
4. Get CI passing on exact current main SHA.
5. Close Sprint 0 only after all acceptance criteria pass.
6. Start Sprint 1 app-specific scaffolds.
7. At each checkpoint report exact SHAs, CI evidence, changed files, remaining work, manual acceptance steps and a copy-paste continuation prompt.


## Complete durable context
Before starting work, also read [docs/PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). It preserves the detailed product scope for all five apps, JavaScript-only technology decisions, architecture boundaries, per-app domain starting points, visual identities, Figma requirements/page checklists, sprint exit criteria, user collaboration preferences, GitHub workflow and next-session procedure. Treat it as required source-of-truth context, not optional background.

If the next-session prompt is copied into a new chat, explicitly instruct that session to read `docs/PROJECT_CONTEXT.md` before making decisions. At closeout, update this file and the project context when decisions or constraints change, and always provide the full copy-paste prompt to the user.
