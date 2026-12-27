# Project State — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

## Latest verified live snapshot — 2026-12-27

- Main: 9520197d74f51f6107a04f0a356cffd8be05c4b4.
- PR #27 merged from exact head 0d8d8d956f8ebfcec8b75a815bc6e2a9b26494d6. Exact-head CI run [52131471209](https://github.com/amirali4602/persian-web-suite/actions/runs/52131471209) passed all 7/7 jobs. Merge commit: 9520197d74f51f6107a04f0a356cffd8be05c4b4.
- Post-merge main CI run [52131754459](https://github.com/amirali4602/persian-web-suite/actions/runs/52131754459) passed all 7/7 jobs on exact main SHA 9520197d74f51f6107a04f0a356cffd8be05c4b4.
- PR #27 adds deterministic Chashni demo data, API-backed restaurant/menu loading, persisted reservation submission, frontend/API contract tests and a Playwright customer journey.
- No open PRs at the latest refresh. Issue #2 remains open; issue #1 is closed. Refresh live state at the beginning of the next session.

## Current sprint state

### Sprint 1 — foundations
Engineering foundation is complete: five independent React/Vite frontends, Express APIs, Prisma schemas, PostgreSQL 16 with five isolated schemas, root orchestration, app tests, PostgreSQL integration tests, five-app Playwright smoke tests and dependency audits. Figma acceptance remains open and deferred.

### Sprint 2 — customer-facing prototypes
Complete for all five apps:
- Chashni: discovery/search/filter, menu detail, in-memory basket and reservation UI.
- Cafe Negar: QR table menu, search/filter, drink customization and demo table order.
- Ketabkhane: search/catalogue, filters, sorting, book details, wishlist and demo checkout.
- Pooshak: collections/campaigns, product variants, wishlist and demo checkout.
- Roydadino: Persian date navigation, event discovery, favorites, ticket selection and demo checkout.

All five customer experiences are Persian RTL prototypes. Only Chashni now has the first persisted customer-domain flow; the other apps remain frontend-only.

### Sprint 3 — Chashni seeded API integration complete; domain work continues

PR #24 added:
- `GET /api/v1/restaurants`
- `GET /api/v1/restaurants/:slug`
- `POST /api/v1/branches/:branchId/reservations`
- Restaurant-to-menu-item relation and real PostgreSQL catalogue/reservation integration coverage.

PR #27 added:
- `apps/restaurant/backend/prisma/seed.js`: repeatable stable-ID/upsert seed for four restaurants, one branch per restaurant and their menu items.
- `npm run db:seed` command.
- Frontend discovery now fetches restaurant/branch data from the catalogue API.
- Opening a restaurant fetches available menu items from its detail endpoint.
- Reservation form posts guest name, ISO date-time, party size and selected branch ID to the API.
- UI states: catalogue loading/retryable error, empty menu, menu loading/error, reservation validation/submission and server-backed confirmation.
- Six Chashni frontend tests, 13 backend tests (including real PostgreSQL seed idempotency), and six Playwright tests (including a Chashni API customer-flow test).

Verification:
- PR #27 exact head `0d8d8d956f8ebfcec8b75a815bc6e2a9b26494d6`, run 52131471209: 7/7 jobs passed.
- Merge commit/main `9520197d74f51f6107a04f0a356cffd8be05c4b4`.
- Post-merge main run 52131754459: 7/7 jobs passed on that exact SHA.

Remaining Chashni gaps:
- Basket remains in-memory; customer orders are not persisted.
- Reservation capacity and overlapping-time conflict checks are not implemented.
- Authentication, payments and notifications are not implemented.
- The demo seed is intended for local/demo data; run it only against the configured Chashni schema.

Next recommended work: add explicit branch reservation capacity and overlapping reservation conflict checks with PostgreSQL integration tests. Then implement persisted order creation and proceed through separate backend/domain slices for Cafe Negar, Ketabkhane, Pooshak and Roydadino.

## Figma — explicitly deferred by the user

Do not inspect, redesign, edit or call Figma tools for now. The user asked to continue using the existing designs and defer changes. This instruction supersedes earlier handoff instructions to retry Figma metadata access. Keep issue #2 open; the deferral is not acceptance.

Known user-provided file keys (canonical URLs and contents remain unverified):
- Chashni: `p1okJQINw7XaEWQQyMy4TV`
- Cafe Negar: `jXA9ic3ahFlTrqxMU761C0`
- Ketabkhane: `fa3m5wQe1LXHtM4I5NyiPy`
- Pooshak: `gKseHyMiRuhn5mdkP9dwgd`
- Roydadino: `ljgFHtRhlMkL9juzUbJXuU`

Do not touch the older duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`. Resume Figma work only when the user explicitly asks.

## Working agreement

- JavaScript ES modules only; Node.js 22+, React/Vite, Express, PostgreSQL/Prisma and REST/OpenAPI.
- Five independent apps; no shared business UI/domain abstractions or recolored common template.
- Persian RTL, responsive layouts, semantic controls and keyboard accessibility.
- Refresh GitHub state and read project docs before every session.
- Use focused branches and PRs; GitHub Actions is the validation source when local tooling is unavailable.
- Verify every check against the exact latest PR head SHA.
- Automatic merging is authorized only with exact-head CI passing, clean reviews, no unresolved threads/material risks, GitHub mergeability/no conflicts, and a non-draft/non-stale PR.
- Never merge failing, stale, conflicted, draft or unverified work.
- Keep issue #2 open while Figma work is deferred.
- Visual/manual acceptance of all five apps is reserved for the user during later QA.
- Every development session must end with a complete next-session prompt.

## Mandatory next-session prompt

Copy the complete prompt below into the next ChatGPT session.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

USER'S CURRENT INSTRUCTION
- Continue implementation without changing, redesigning, inspecting or editing Figma for now. Use the existing designs. Do not call Figma tools unless the user later asks to resume Figma work.
- Keep issue #2 open. Figma acceptance is deferred, not passed.
- Do not touch the older duplicate Chashni Figma key u2lA8s02kzQ5Iyl4Kmbdos.

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state: main SHA, open PRs, issues, branches, Actions, and exact-head checks. Treat the snapshot below as a starting point only.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md and CONTRIBUTING.md.
3. Inspect the Chashni backend schema, API, seed script, frontend, tests and README before selecting the next change.
4. Use focused branches and PRs. Verify CI against the exact latest PR head SHA.
5. Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md and CONTRIBUTING.md after meaningful work, with a complete continuation prompt.

LATEST VERIFIED GITHUB STATE — 2026-12-27 (REFRESH AGAIN)
- Main: 9520197d74f51f6107a04f0a356cffd8be05c4b4.
- PR #27 merged from exact head 0d8d8d956f8ebfcec8b75a815bc6e2a9b26494d6; exact-head CI run 52131471209 passed all 7/7 jobs; merge commit 9520197d74f51f6107a04f0a356cffd8be05c4b4.
- Post-merge main CI run 52131754459 passed all 7/7 jobs on exact main SHA 9520197d74f51f6107a04f0a356cffd8be05c4b4.
- PR #27 added deterministic Chashni seed data, API-backed restaurant/menu loading, persisted reservation submission, frontend/API tests and a Playwright customer-flow test.
- No open PRs at the latest refresh. Issue #2 remains open; issue #1 is closed.
- Earlier Sprint 3 PR #24 added persisted restaurant/menu catalogue and reservation endpoints; PR #27 completes the first seeded customer integration.
- Refresh the live snapshot before doing any new work.

CURRENT PROJECT STATE
- Five independent Persian-first JavaScript applications: restaurant (Chashni), cafe (Cafe Negar), bookstore (Ketabkhane), fashion (Pooshak), events (Roydadino).
- Sprint 1 engineering foundation is complete. Figma acceptance remains open and deferred by the user's current instruction.
- Sprint 2 customer-facing frontend prototypes are complete for all five apps. Their baskets and non-Chashni workflows remain in-memory/sample state.
- Chashni Sprint 3:
  - GET /api/v1/restaurants lists restaurants and branches.
  - GET /api/v1/restaurants/:slug returns restaurant details, branches and available menu items.
  - POST /api/v1/branches/:branchId/reservations validates guest name, future start time and party size 1–20, verifies branch and persists a pending reservation.
  - apps/restaurant/backend/prisma/seed.js seeds four restaurants, one branch each and menu items using stable IDs/upserts; npm run db:seed is repeatable.
  - Chashni frontend now fetches catalogue and menu data from the API and posts reservation requests to the selected branch. Loading, retryable catalogue error, empty-menu, reservation error/submitting and persisted-success states are implemented.
  - Frontend basket remains in-memory. No order persistence, payment, authentication, reservation capacity/conflict checks or notifications are implemented.
- Exact PR #27 head CI included six Chashni frontend tests, 13 backend tests including real PostgreSQL seed idempotency, and six Playwright tests including the new Chashni API customer flow. All seven repository jobs passed.
- Next recommended task: add reservation capacity/overlap conflict rules with explicit branch capacity and real PostgreSQL integration tests. Then persist customer orders and continue independent backend workflows for Cafe Negar, Ketabkhane, Pooshak and Roydadino.
- Do not claim production-ready reservations until capacity/conflict, auth and operational requirements are implemented.
- Visual/manual acceptance of all five apps remains the user's responsibility during the later QA/polish phase.

FIGMA — DEFERRED, DO NOT CHANGE NOW
User-provided keys (canonical URLs and contents remain unverified):
- Chashni: p1okJQINw7XaEWQQyMy4TV
- Cafe Negar: jXA9ic3ahFlTrqxMU761C0
- Ketabkhane: fa3m5wQe1LXHtM4I5NyiPy
- Pooshak: gKseHyMiRuhn5mdkP9dwgd
- Roydadino: ljgFHtRhlMkL9juzUbJXuU
No Figma edits, redesigns or metadata verification are authorized for now. Continue with the existing designs. Do not close issue #2. Resume Figma only after the user asks.

WORKING AGREEMENT
- JavaScript ES modules only; Node.js 22+, React/Vite, Express, PostgreSQL/Prisma, REST/OpenAPI.
- Keep five apps' business domains, UIs, schemas, tests, docs and identities independent. No shared business UI/domain abstractions or recolored common template.
- Persian RTL, accessible semantic controls, keyboard operation and responsive behavior.
- Use GitHub Actions if local tooling is unavailable. Verify exact SHA and all checks; do not infer passing from a previous commit.
- Automatic merge is authorized only when latest exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and PR is not draft or stale.
- Never merge failing, stale, conflicted, draft or unverified work.
- Keep issue #2 open until Figma gates are explicitly resumed and passed.
- Always finish with a complete next-session prompt.
```
