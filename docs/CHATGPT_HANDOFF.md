# ChatGPT Handoff — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

Read `PROJECT_STATE.md`, `docs/PROJECT_CONTEXT.md`, `docs/CHATGPT_HANDOFF.md`, `docs/SPRINT_STATUS.md`, `docs/ROADMAP.md` and `docs/ARCHITECTURE.md` before development. Inspect the latest merged repository state; never rely on stale hashes.

## Latest verified GitHub state — 2026-12-27 (refreshed after PR #24)

- Main: d49c19495c333349950ce3dcba7afeef64c6eefb (PR #24 squash merge).
- PR #14 exact head cfd6df47c6e9d21ab42917884b4ceee97c5099d4; run 52081320448 passed 7/7; merge 218c19de740d90eeac28b5732371343df106ccdf.
- PR #15 exact head 7458ff8582695de214a08e851b66065db8b54f4a; run 52113841395 passed 7/7; merge 6d53969960b1664a7e462e7d0c3c93e9a7e46877.
- PR #18 exact head 4f1120c81663d993763c8968c8492e6069c3cac5; run 52114850755 passed 7/7; merge 4395dfab82b0da250e68c2e5123f0316e6d62a6c.
- PR #17 exact head 9ebe6d7102d8eee063babfb02feb0d575caf9e9e; run 52114918609 passed 7/7; merge 349782ed141f7af9930ca3fc301e9f4d2edb2dd5.
- PR #16 exact head e2e3f34140b94d4e366f753232c04af7dbf47ff5; run 52115475408 passed 7/7; merge 274832f753bf0464b2d8c83ae447d75c6d9dda1b.
- PR #19 exact head 66f374356fabd85c02aeb748b5ccedd508131dd2; run 52115929168 passed 7/7; merge 2679cb02b74f7046acdf074bbd9d6473b804d667.
- PR #20 exact head 9ec73c56cba66a596cc82b811082381eade62683; run 52116819627 passed 7/7; merge 5be6392ccd54a21ca853739ac1b352c75e2122e5.
- PR #21 exact head bf7a0edba1a013db9d820bcf0480605625ae4f24; run 52117227659 passed 7/7; merge 4e5965e0b56a1c3b45a744c251eac9884f89d90e.
- PR #22 exact head e1e549b4a75b7cd2998aa7cfece94d508ade410a; run 52117738525 passed 7/7; merge a1dab60d725c2869b756bb2b6805f5ea6e59938a.
- PR #23 exact head 7d853f4fb76967b895b2e310c0b11e2a2368d14c; run 52118745895 passed 7/7; merge f854550e6af80499e3727d3b2f245ae3b6b4c938.
- PR #24 exact head a80d0dd80b0cb926b132a56beea63e27e2946c09; run 52119189718 passed 7/7; merge d49c19495c333349950ce3dcba7afeef64c6eefb.
- Main post-merge runs 52117159857, 52117669399, 52118003165 and latest 52119449506 passed all seven jobs on their exact merge SHAs.
- No open PRs at the last live check. Issue #2 remains open; issue #1 is closed.
- Figma metadata retry was blocked by the Starter-plan MCP call limit. The user explicitly authorized proceeding with existing designs and deferring major redesign until later; no Figma inspection or edits are claimed.

## Product and engineering requirements

Five independent Persian-first apps:
1. Chashni / چاشنی — restaurant discovery, menu, reservation, checkout/order tracking, kitchen operations.
2. Cafe Negar / کافه‌نگار — QR menu, drink customization, table ordering/status, barista queue, loyalty.
3. Ketabkhane / کتاب‌خانه — search/catalogue, book detail, author/publisher, cart/checkout, reading lists/reviews, inventory.
4. Pooshak / پوشاک — fashion campaigns, asymmetric editorial merchandising, product galleries/variants, cart/checkout, tracking.
5. Roydadino / رویدادینو — event discovery, date navigation, event details, seat/ticket checkout, QR tickets, check-in, organizer dashboard.

Stack: JavaScript ES modules only; React + Vite; Node.js + Express; PostgreSQL + Prisma; REST/OpenAPI. Each app owns its UI, domain, backend, schema, tests, documentation, visual identity and design system. No shared business UI/domain abstractions and no recolored shared template. Persian RTL, responsive desktop/mobile behavior, accessibility and keyboard operation are mandatory.

## Engineering foundation already merged

- Five independent frontend/API foundations, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose with five isolated schemas.
- Separate liveness at `/api/health` and Prisma `SELECT 1` readiness at `/api/health/ready` (503 when unavailable).
- Root `npm run dev` starts all ten frontend/API processes.
- Vitest + React Testing Library, API tests, PostgreSQL integration tests, five-app Playwright smoke tests.
- Root and per-app high-severity dependency audits.
- PR #11 adds one database-independent readiness failure test per app.
- Exact-head PR #11 and post-merge main CI both passed seven jobs.

## Sprint 2 progress — frontend prototypes complete

All five applications have customer-facing frontend prototypes merged:
- Chashni (PR #15): restaurant search, category filters, menu details, in-memory basket and demo reservation. Five interaction tests.
- Cafe Negar (PR #17): QR-style table query, menu search/filter, drink customization, live pricing, in-memory table basket and demo barista confirmation. Five tests.
- Ketabkhane (PR #19): title/author/publisher/subject search, genre filters, sorting, book details, wishlist, in-memory basket and demo checkout. Seven tests.
- Pooshak (PR #21): campaign/collection browsing, search/filter/sort, size/color variants, SKU/stock, wishlist, variant-aware basket and demo checkout. Seven tests.
- Roydadino (PR #22): Persian-calendar date navigation, event categories/search, varied event cards, favorites, event detail, ticket types/quantity, in-memory basket and demo checkout. Seven tests.

All five exact-head PR CI runs passed all seven repository jobs, including the five-app Playwright smoke suite. PR #18 stabilized root API startup.

## Sprint 3 progress — first persisted Chashni slice merged

PR #24 adds a restaurant-to-menu-item relation, database-backed restaurant list/detail endpoints and validated reservation creation. A real PostgreSQL integration test creates a temporary restaurant, branch, menu item and reservation, verifies persistence and cleans up. CI now applies each isolated Prisma schema before database integration tests. Exact-head and post-merge main runs both passed 7/7.

Next: add deterministic Chashni seed data and connect its frontend catalogue/menu and reservation form to the new API. Capacity/conflict checks, authentication, order persistence, payment and notifications remain future work.

All five applications now have customer-facing frontend prototypes merged:
- Chashni (PR #15): restaurant search, category filters, menu details, in-memory basket and demo reservation. Five interaction tests.
- Cafe Negar (PR #17): QR-style table query, menu search/filter, drink size/milk/sweetness/extras customization, live pricing, in-memory table basket and demo barista confirmation. Five tests.
- Ketabkhane (PR #19): title/author/publisher/subject search, genre filters, sorting, book details, wishlist, in-memory basket and demo checkout. Seven tests.
- Pooshak (PR #21): campaign/collection browsing, search/filter/sort, size/color variants, SKU/stock, wishlist, variant-aware basket and demo checkout. Seven tests.
- Roydadino (PR #22): Persian-calendar date navigation, event categories/search, varied event cards, favorites, event detail, ticket types/quantity, in-memory basket and demo checkout. Seven tests.

All five exact-head PR CI runs passed all seven repository jobs, including the five-app Playwright smoke suite. PR #18 stabilized root API startup by using backend start scripts rather than Node watch-mode dev scripts.

All five experiences remain frontend-only prototypes. No API persistence, live reservations, POS/barista integration, inventory reservation, payment, shipping, QR ticket issuance or attendee check-in integration is claimed. Next: Sprint 3 app-specific domain workflows and persistence, starting with Chashni after inspecting its current API and Prisma schema.

PR #15 delivered Chashni's first customer-facing prototype: search, category filtering, restaurant cards, menu dialogs, in-memory basket and demo reservation. Five interaction tests passed; all seven exact-head CI jobs passed on 7458ff8582695de214a08e851b66065db8b54f4a. PR #17 delivered Cafe Negar QR table identification, searchable/filterable menu, drink size/milk/sweetness/extras customization, live pricing, in-memory basket and demo barista confirmation. Five interaction tests passed; all seven exact-head CI jobs passed on 9ebe6d7102d8eee063babfb02feb0d575caf9e9e. PR #18 stabilized root multi-app API startup and passed all seven exact-head checks including Playwright. Both app journeys are frontend-only prototypes: no persistence, real reservation/POS integration or payment processing. Next: Ketabkhane catalogue/search journey, then Pooshak and Roydadino.

## Known engineering gaps

- Chashni now has initial persisted catalogue and reservation endpoints (PR #24), but the frontend is not yet wired to them. Add seed data and connect the customer flow next.
- Reservation capacity/conflict checks, authentication, order persistence, payment and notifications are not implemented.
- Cafe Negar, Ketabkhane, Pooshak and Roydadino remain frontend-only prototypes with in-memory sample data/state. Their backend domain workflows are future Sprint 3 work.
- Chashni has five focused interaction tests, Cafe Negar five, Ketabkhane seven, Pooshak seven and Roydadino seven. Exact-head CI passed for all five apps.
- Playwright checks Persian lang/RTL, visible main/h1 and API liveness. It does not cover full customer journeys, mobile viewports or keyboard accessibility.
- CI now runs Prisma db push for all five isolated schemas before database tests; Chashni has a real PostgreSQL catalogue/reservation integration test.
- npm audit --audit-level=high passes, but machine-readable advisory reports/counts are not retained.
- No local Docker-capable runtime or local test run was performed in the last session.

- The five customer-facing frontend prototypes are complete, but their sample data and customer actions are in-memory. Backend API/domain persistence, real reservations, POS/barista integration, inventory, payments, shipping, QR ticket issuance and check-in remain unimplemented.
- Chashni has five focused interaction tests, Cafe Negar five, Ketabkhane seven, Pooshak seven and Roydadino seven. Exact-head CI passed for all five apps.
- Playwright checks Persian lang/RTL, visible main/h1 and API liveness. It does not cover full customer journeys, mobile viewports, keyboard accessibility or full readiness scenarios.
- npm audit --audit-level=high passes, but machine-readable advisory reports/counts are not retained.
- No local Docker-capable runtime or local test run was performed in the last session.

- Frontend tests are shallow shell checks (three assertions per app); no meaningful customer interaction coverage yet.
- Playwright checks Persian lang/RTL, visible main/h1 and API liveness. It does not cover customer journeys, mobile viewports, keyboard accessibility or full readiness scenarios.
- `npm audit --audit-level=high` passes, but machine-readable advisory reports/counts are not retained.
- No local Docker-capable runtime or local test run was performed in the last session.

## Figma — redesign deferred by user; metadata still blocked

Known existing keys supplied by the user:
- Chashni: `p1okJQINw7XaEWQQyMy4TV`
- Cafe Negar: `jXA9ic3ahFlTrqxMU761C0`
- Ketabkhane: `fa3m5wQe1LXHtM4I5NyiPy`
- Pooshak: `gKseHyMiRuhn5mdkP9dwgd`
- Roydadino: `ljgFHtRhlMkL9juzUbJXuU`

Do not touch older duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

The last session created a Figma session but the first metadata read was rejected by the Figma MCP Starter-plan tool-call limit. No metadata, screenshot, page inventory or edits were returned. Do not state that designs were inspected or changed. Do not ask the user to resend keys or URLs.

When Figma access resets:
1. Inspect metadata and screenshots for all five existing files.
2. Redesign them so their layouts are genuinely different, not merely recolored shared templates.
3. Vary header proportions, page hierarchy, grids, carousel counts, navigation and image treatments.
4. Preserve Persian RTL, app identity and editable Figma layers.
5. Verify changes and update all five Figma READMEs with canonical links, keys, page inventories, actual design coverage and remaining gaps. Link verified files from app READMEs.

Design directions:
- Chashni: photography-led restaurant editorial layout.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore layout.
- Cafe Negar: minimal, warm, menu-focused café layout.
- Roydadino: dynamic event discovery, date navigation and varied event cards.

## Remaining Sprint 1 / Figma acceptance

- Keep issue #2 open until all five existing files and canonical references are verified and the Figma hard acceptance requirements pass.
- Per the user's explicit instruction, continue Sprint 2 using the existing designs; defer major redesign and final design verification to a later phase.
- When Figma access returns, inspect and redesign the five files distinctly, update each Figma README and app README links with verified evidence.
- The user performs final visual/manual acceptance of all five applications together during late QA/polish.

## Working agreement

- Use focused branches and PRs.
- Auto-merge only if exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Never merge failing, stale, conflicted or unverified PRs.
- Update `PROJECT_STATE.md`, `docs/CHATGPT_HANDOFF.md` and `docs/SPRINT_STATUS.md` after meaningful work.
- Always finish with a complete next-session prompt.
- Do not invent file links, SHAs, CI results, screenshots or completion claims.

## Mandatory next-session prompt

Copy the complete prompt below into the next ChatGPT session.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state: main SHA, open PRs, issues, branches, Actions and exact-head checks.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md and docs/ARCHITECTURE.md.
3. Inspect current backend APIs, Prisma schemas, tests and app READMEs before selecting a Sprint 3 domain slice.
4. Retry Figma metadata access first. It was blocked by the Figma MCP Starter-plan call limit on 2026-12-27. Do not ask the user to resend keys or URLs.
5. Do not touch duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos.

LATEST VERIFIED GITHUB STATE (RECHECK)
- Main: d49c19495c333349950ce3dcba7afeef64c6eefb (PR #24 squash merge).
- PR #14 exact head cfd6df47c6e9d21ab42917884b4ceee97c5099d4; run 52081320448 passed 7/7; merge 218c19de740d90eeac28b5732371343df106ccdf.
- PR #15 exact head 7458ff8582695de214a08e851b66065db8b54f4a; run 52113841395 passed 7/7; merge 6d53969960b1664a7e462e7d0c3c93e9a7e46877.
- PR #18 exact head 4f1120c81663d993763c8968c8492e6069c3cac5; run 52114850755 passed 7/7; merge 4395dfab82b0da250e68c2e5123f0316e6d62a6c.
- PR #17 exact head 9ebe6d7102d8eee063babfb02feb0d575caf9e9e; run 52114918609 passed 7/7; merge 349782ed141f7af9930ca3fc301e9f4d2edb2dd5.
- PR #16 exact head e2e3f34140b94d4e366f753232c04af7dbf47ff5; run 52115475408 passed 7/7; merge 274832f753bf0464b2d8c83ae447d75c6d9dda1b.
- PR #19 exact head 66f374356fabd85c02aeb748b5ccedd508131dd2; run 52115929168 passed 7/7; merge 2679cb02b74f7046acdf074bbd9d6473b804d667.
- PR #20 exact head 9ec73c56cba66a596cc82b811082381eade62683; run 52116819627 passed 7/7; merge 5be6392ccd54a21ca853739ac1b352c75e2122e5.
- PR #21 exact head bf7a0edba1a013db9d820bcf0480605625ae4f24; run 52117227659 passed 7/7; merge 4e5965e0b56a1c3b45a744c251eac9884f89d90e.
- PR #22 exact head e1e549b4a75b7cd2998aa7cfece94d508ade410a; run 52117738525 passed 7/7; merge a1dab60d725c2869b756bb2b6805f5ea6e59938a.
- Main post-merge runs 52117159857, 52117669399 and 52118003165 passed 7/7 on their exact merge SHAs.
- PR #23 exact head 7d853f4fb76967b895b2e310c0b11e2a2368d14c; run 52118745895 passed 7/7; merge f854550e6af80499e3727d3b2f245ae3b6b4c938.
- PR #24 exact head a80d0dd80b0cb926b132a56beea63e27e2946c09; run 52119189718 passed 7/7 including real PostgreSQL catalogue/reservation integration; merge d49c19495c333349950ce3dcba7afeef64c6eefb.
- Post-PR24 main run 52119449506 passed 7/7 on exact main SHA d49c19495c333349950ce3dcba7afeef64c6eefb.
- No open PRs at last check. Issue #2 remains open; issue #1 is closed. Refresh before new work.

CURRENT PROJECT STATE
- Sprint 1 engineering foundation is complete. Figma redesign/verification remains open and deferred by the user's explicit instruction to keep using the existing designs and change/refine them later. Keep issue #2 open; this is a deferral, not acceptance.
- Sprint 2 frontend customer prototypes are complete for all five apps:
  - Chashni (#15): restaurant search, filters, menu details, in-memory basket and demo reservation. Five interaction tests.
  - Cafe Negar (#17): QR-style table query, menu search/filter, drink size/milk/sweetness/extras, live pricing, in-memory table basket and demo barista confirmation. Five tests.
  - Ketabkhane (#19): title/author/publisher/subject search, genre filters, sorting, book details, wishlist, in-memory basket and demo checkout. Seven tests.
  - Pooshak (#21): campaign/collection browsing, search/filter/sort, size/color variants, SKU/stock, wishlist, variant-aware basket and demo checkout. Seven tests.
  - Roydadino (#22): Persian-calendar date navigation, event categories/search, varied event cards, favorites, event detail, ticket types/quantity, in-memory basket and demo checkout. Seven tests.
- All five frontend prototype PR runs passed all seven repository jobs; five-app Playwright smoke tests passed. Main post-merge CI run 52118003165 passed 7/7 on a1dab... .
- PR #24 added the first persisted Chashni API slice; its exact-head CI and post-merge main CI run 52119449506 both passed all seven jobs.
- PR #18 stabilized root multi-app API startup using backend start scripts (frontends retain dev scripts) to avoid Node watch restart races.
- All five apps have frontend prototypes. Chashni now also has its first persisted backend slice: GET /api/v1/restaurants, GET /api/v1/restaurants/:slug (branches + available menu items), and POST /api/v1/branches/:branchId/reservations. MenuItem now belongs to Restaurant; reservation input validates guest name, future start time, party size 1–20 and branch existence.
- CI now runs prisma db push for each isolated app schema before database integration tests. Chashni's real PostgreSQL integration test creates a restaurant, branch, menu item and reservation, verifies persistence and cleans up.
- Sprint 3 is in progress. Next: add deterministic Chashni seed data/script and connect the Chashni frontend catalogue/menu and reservation form to these endpoints, with frontend/API integration tests. Reservation capacity/conflict checks, authentication, order persistence, payment and notifications remain future work. Keep each app domain independent.
- Visual/manual acceptance of all five applications remains the user's responsibility during later QA/polish.

FIGMA FILES — USER-PROVIDED KEYS, NOT YET VERIFIED
- Chashni: p1okJQINw7XaEWQQyMy4TV
- Cafe Negar: jXA9ic3ahFlTrqxMU761C0
- Ketabkhane: fa3m5wQe1LXHtM4I5NyiPy
- Pooshak: gKseHyMiRuhn5mdkP9dwgd
- Roydadino: ljgFHtRhlMkL9juzUbJXuU
Do not touch duplicate key u2lA8s02kzQ5Iyl4Kmbdos. Figma metadata, screenshots, page inventories and edits were unavailable because of the Starter-plan call limit. Continue with existing designs; never claim verification or modification without evidence.

LATER FIGMA REFINEMENT
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation and varied cards.
When access returns, make layouts genuinely different, preserve Persian RTL and editable layers, verify actual contents, then update all five Figma READMEs and app README links with canonical verified URLs and real coverage. Do not create duplicates.

WORKING AGREEMENT
- JavaScript ES modules only.
- Five independent Persian-first apps; no shared business UI/domain abstractions or recolored common template.
- Focused branches and PRs; GitHub Actions for validation; exact-SHA verification.
- Automatic merging only when exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and PR is not draft or stale.
- Update project state, handoff, sprint status and roadmap after meaningful work.
- Visual/manual acceptance of all five apps remains the user's responsibility during later QA.
- Always finish with a complete next-session prompt.
```