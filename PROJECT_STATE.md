# Project State — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

## Verified live snapshot — 2026-12-27 (refreshed after PR #24)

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
- Post-merge main runs 52117159857, 52117669399, 52118003165 and latest 52119449506 passed all seven jobs on their exact merge SHAs.
- No open PRs at the last live check. Issue #2 remains open; issue #1 is closed. Refresh live state next session.
- Figma metadata retry was blocked by the Starter-plan MCP call limit. The user explicitly instructed continuing with existing designs and changing/refining them later. No Figma inspection or edits are claimed.

## Historical snapshot

The previous snapshot below is retained as historical context only; use the refreshed live snapshot above.

- Current main: `4c465ba3cdf7566540eaf61d96091631e93f7afb` (PR #12 merge commit).
- PR #11 merged at `c3db807ef46654b2baefa7fcc77c4237e60283fc`; exact head `fbca6b9a0cab6c8c0f63feabe8f21bf30bb6c202`; exact-head CI run [52026414056](https://github.com/amirali4602/persian-web-suite/actions/runs/52026414056) passed all seven jobs.
- PR #12 [merged](https://github.com/amirali4602/persian-web-suite/pull/12) at `4c465ba3cdf7566540eaf61d96091631e93f7afb); exact head `5a7d2fa2d6c57fb0f53e3817095f2fe781b696c1`; exact-head CI run [52030690615](https://github.com/amirali4602/persian-web-suite/actions/runs/52030690615) passed all seven jobs.
- Post-merge main CI run [52031018557](https://github.com/amirali4602/persian-web-suite/actions/runs/52031018557) is running on exact main SHA `4c465ba3cdf7566540eaf61d96091631e93f7afb`; six app/Playwright jobs were still in progress at last check.
- Open PRs: none. Issue #1 is closed; issue [#2 Sprint 1](https://github.com/amirali4602/persian-web-suite/issues/2) remains open.
- Refresh live state and exact-head checks at the start of the next session.

## Sprint 1 engineering foundation

Completed and merged:
- Five independent React/Vite frontends and Express APIs, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose with five isolated schemas.
- Separate liveness and Prisma `SELECT 1` readiness; readiness returns HTTP 503 when PostgreSQL is unavailable.
- Root `npm run dev` starts all ten services.
- Vitest/RTL frontend shell tests, API tests, PostgreSQL integration tests and five-app Playwright smoke tests.
- Root and per-app frontend/backend high-severity dependency audits.
- PR #11 adds one DB-independent readiness failure-path test per app: liveness remains HTTP 200 while readiness returns HTTP 503 with `not_ready` / `disconnected`.
- Exact-head PR #11 CI and post-merge main CI both passed all seven jobs.

## Engineering verification findings and remaining gaps

- Chashni has five focused customer interaction tests, Cafe Negar five, Ketabkhane seven, Pooshak seven and Roydadino seven. Each app's exact-head PR CI passed all seven repository jobs.
- The five-app Playwright smoke suite verifies Persian lang/RTL, visible main/h1 and API liveness. It does not yet test full customer journeys, mobile viewports or keyboard accessibility.
- All five customer experiences are frontend-only prototypes with in-memory data/state; no production API persistence or real commerce/ticket/reservation integrations are claimed.
- npm audit --audit-level=high passes, but machine-readable audit reports/advisory counts are not retained.
- CI starts PostgreSQL 16, waits for each app schema, runs real database readiness success tests, Prisma validation and app audits.
- Compose initializes five schemas using infrastructure/postgres/init.sql; init SQL runs only for a newly initialized Postgres data volume.
- No local Docker-capable runtime or local repository test run was performed in this session.

- Chashni has five focused customer interaction tests, Cafe Negar has five, and Ketabkhane has seven; their exact-head CI runs passed all seven repository jobs. Fashion and events still have their original shallow shell coverage and are next for Sprint 2 journeys.
- Playwright still provides five-app smoke coverage (Persian lang/RTL, visible main/h1 and API liveness); it does not yet test full customer journeys, mobile viewports or keyboard accessibility.
- Playwright has five smoke cases validating Persian lang/RTL, visible main/h1, and API liveness. It does not test customer journeys, mobile viewports, keyboard accessibility or full readiness behavior.
- Audit commands use `npm audit --audit-level=high`; passing runs are verified, but the workflow does not preserve a machine-readable audit report/advisory count.
- CI starts PostgreSQL 16, waits for each app schema, runs real database readiness success tests, Prisma validation and app audits.
- Compose initializes five schemas using `infrastructure/postgres/init.sql`; init SQL runs only for a newly initialized Postgres data volume.
- No local Docker-capable runtime or local repository test run was performed in this session.

## Figma verification — blocked by Starter-plan tool-call limit

The user supplied the known existing Figma file keys below. These are recorded as user-provided identifiers, not as independently re-verified metadata. A Figma session was created, but the first metadata read was rejected with the Figma MCP Starter-plan tool-call-limit message. No metadata, page inventory, screenshot or edit could be obtained in this session. No design changes are claimed, and no files were created. Per the user's explicit decision, keep using these existing designs for Sprint 2 and defer redesign/verification to a later QA phase; this is not Figma acceptance.

| App | Known file key | Canonical URL | Metadata / screenshots |
|---|---|---|---|
| Chashni | `p1okJQINw7XaEWQQyMy4TV` | Pending verification | Blocked by tool-call limit |
| Cafe Negar | `jXA9ic3ahFlTrqxMU761C0` | Pending verification | Blocked by tool-call limit |
| Ketabkhane | `fa3m5wQe1LXHtM4I5NyiPy` | Pending verification | Blocked by tool-call limit |
| Pooshak | `gKseHyMiRuhn5mdkP9dwgd` | Pending verification | Blocked by tool-call limit |
| Roydadino | `ljgFHtRhlMkL9juzUbJXuU` | Pending verification | Blocked by tool-call limit |

Do not touch the older duplicate Chashni file `u2lA8s02kzQ5Iyl4Kmbdos`.

### Required Figma work when access is available

1. Retry Figma metadata access for all five supplied keys; inspect actual pages, frames, layers and screenshots.
2. Redesign each existing file so its layout is genuinely distinct, not a recolored common template:
   - Chashni: photography-led restaurant editorial layout.
   - Pooshak: bold fashion campaign and asymmetric grids.
   - Ketabkhane: search/catalogue-first bookstore layout.
   - Cafe Negar: minimal, warm, menu-focused café layout.
   - Roydadino: dynamic event discovery, date navigation and varied event cards.
3. Vary header proportions, page hierarchy, grids, carousel counts, navigation and image treatments.
4. Preserve Persian RTL, app identity and editable Figma layers.
5. Verify the resulting changes. Record canonical links, file keys, page inventories, screenshots/verification evidence and remaining gaps in each app's Figma README and link verified files from app READMEs.
6. Do not claim any file was inspected or edited until a successful tool result confirms it.

## Sprint 2 progress — complete

- Chashni PR #15: restaurant search, filters, menu details, in-memory basket and demo reservation; five interaction tests.
- Cafe Negar PR #17: QR-style table query, menu search/filter, drink customization and demo barista confirmation; five interaction tests.
- Ketabkhane PR #19: search, genre filters, sorting, book details, wishlist, basket and demo checkout; seven interaction tests.
- Pooshak PR #21: campaign/collections, product search, size/color variants, SKU/stock, wishlist, basket and demo checkout; seven interaction tests.
- Roydadino PR #22: Persian date navigation, event search/categories, favorites, ticket type/quantity, basket and demo checkout; seven interaction tests.
- All five exact-head PR runs passed all seven repository jobs, including the five-app Playwright smoke suite. PR #18 stabilized multi-app API startup.
- These remain frontend-only prototypes; API persistence and real integrations are Sprint 3 work.
- Next: Sprint 3 domain workflows and persistence, beginning with a focused Chashni API/database vertical slice.

- Sprint 2 is in progress by explicit user direction to continue using the existing five designs and defer major Figma changes until later.
- PR #15 delivered Chashni's first interactive customer-facing frontend slice: restaurant search, category filters, restaurant/menu dialogs, in-memory basket quantity controls and a demo reservation form.
- Five Chashni interaction tests were added. Exact-head PR CI run 52113841395 passed all seven jobs, including the restaurant frontend/API/Prisma job and five-app Playwright smoke tests.
- The current Chashni sample data, basket and reservation are frontend-only prototypes. API persistence, payment and real reservation integration remain future work.
- PR #17 adds Cafe Negar QR-table identification, searchable/filterable menu, drink customization (size/milk/sweetness/extras), live pricing, in-memory table basket and demo barista confirmation. Five interaction tests passed in exact-head run 52114918609.
- PR #18 stabilizes root multi-app startup by using backend `start` scripts instead of watch-mode `dev` scripts; exact-head run 52114850755 and post-merge main run 52115327285 passed all seven jobs.
- PR #19 adds Ketabkhane's title/author/publisher/subject search, genre filters, sorting, book details, wishlist, in-memory basket and demo checkout. Seven interaction tests passed in exact-head run 52115929168.
- All three customer journeys remain frontend-only prototypes; no API persistence, live reservation/POS integration, inventory reservation, payment or shipping is claimed.
- Next focused customer journey: Pooshak fashion collections and product variants, then Roydadino event discovery and ticket selection in independent branches/PRs.

## Remaining Sprint 1 acceptance

1. Keep issue #2 open until the five existing Figma files, canonical URLs and actual design contents are verified.
2. The user has authorized Sprint 2 implementation to proceed using the current designs; major redesign/refinement is deferred to a later design/QA phase.
3. When Figma access returns, inspect all five files, perform the distinct redesigns, update the five Figma READMEs and app README links with verified evidence.
4. Close issue #2 only after all Figma hard acceptance requirements pass.
5. Visual/manual acceptance of all five applications remains reserved for the user during the later QA/polish stage.

## Working agreement

- JavaScript ES modules only; five independent Persian-first apps; no shared business UI/domain abstractions or recolored common template.
- Refresh live GitHub state and read project docs before every session.
- Use focused branches and PRs.
- Automatic merging is authorized only when exact-head CI passes, reviews are clean, there are no unresolved threads/material risks, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Never merge failing, stale, conflicted, draft or unverified work.
- Visual/manual acceptance is reserved for the user.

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