## Authoritative next-session prompt

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

CURRENT PRIORITY
Finish Sprint 1 Figma inspection, redesign and verification. The user explicitly resumed this work; older instructions to defer Figma are superseded.

MANDATORY FIRST ACTIONS
1. Refresh live GitHub main SHA, open PRs, issues, branches and Actions.
2. Check main CI run 52158106207 against exact SHA 52476cd4e0c316ea871ed23a051893b89b03b4be. At last poll, six jobs passed and Playwright was still running.
3. PR #30 is already merged. Exact head 74d7d111f2652ee211a45b2cc1b69046685261f8; exact-head run 52142819777 passed 7/7; merge commit/main 52476cd4e0c316ea871ed23a051893b89b03b4be.
4. No open PRs. Issue #2 remains open.
5. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md and CONTRIBUTING.md.

FIGMA FILES
Chashni: https://www.figma.com/file/p1okJQINw7XaEWQQyMy4TV/Persian-Web-Suite-%E2%80%94-Chashni-Restaurant
Cafe Negar: https://www.figma.com/file/jXA9ic3ahFlTrqxMU761C0/Persian-Web-Suite-%E2%80%94-Cafe-Negar-Caf%C3%A9
Ketabkhane: https://www.figma.com/file/fa3m5wQe1LXHtM4I5NyiPy/Persian-Web-Suite-%E2%80%94-Ketabkhane-Bookstore
Pooshak: https://www.figma.com/file/gKseHyMiRuhn5mdkP9dwgd/Persian-Web-Suite-%E2%80%94-Pooshak-Fashion
Roydadino: https://www.figma.com/file/ljgFHtRhlMkL9juzUbJXuU/Persian-Web-Suite-%E2%80%94-Roydadino-Events

FIGMA ACCESS STATUS
- All five file identities and canonical URLs were verified in prior successful metadata reads.
- Current native Figma MCP get_metadata call still reports the Starter-plan tool-call limit.
- Current Composio FIGMA_DISCOVER_FIGMA_RESOURCES call returned “Rate limit exceeded” for Chashni.
- Current Composio FIGMA_GET_FILE_NODES fallback for previously observed Ketabkhane homepage node 2:2 returned HTTP 429.
- STOP all Figma reads/writes while rate-limited; do not keep retrying. Wait until rate limits plausibly reset before one carefully scoped call.
- No screenshots have been visually inspected and no canvas edits have been made. Do not claim redesign or content coverage.
- Never touch duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos.

DESIGN REQUIREMENTS
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign, asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation, varied event cards.
- Preserve Persian RTL, each app's identity and genuinely editable layers.

NEXT ACTIONS
1. Verify main CI 52158106207 has completed successfully on exact SHA.
2. Once Figma rate limits plausibly reset, inspect one file at a time: pages, frame hierarchy, screenshots and mobile/responsive states. Stop immediately on any 429.
3. Redesign each file using editable Figma canvas nodes; do not substitute variable-only operations for frame/layer authoring.
4. Verify structure and visual output after each redesign; record exact node IDs, screenshots and actual coverage in each app/design/figma/README.md.
5. Recheck all app README links.
6. Review every hard acceptance criterion in Issue #2. Keep it open until all five designs pass and user completes final visual acceptance.
7. Do not start the next sprint until the user accepts all five designs.

WORKING AGREEMENT
- JavaScript ES modules only; five independent applications and domain boundaries.
- Focused branches and PRs; exact-SHA GitHub Actions validation.
- Automatic merging only when all required gates pass, reviews are clean, no unresolved threads exist, GitHub confirms mergeability, and PR is non-draft/non-stale.
- Never claim unverified Figma changes, screenshots or coverage.
- Update project state and handoff docs after meaningful work.
- Always finish with a complete continuation prompt.
```
## Live continuation update — 2026-12-27 19:15 UTC

- Current main: `52476cd4e0c316ea871ed23a051893b89b03b4be`.
- PR #30 is merged. Exact head `74d7d111f2652ee211a45b2cc1b69046685261f8`; merge commit/current main `52476cd4e0c316ea871ed23a051893b89b03b4be`; exact-head CI [52142819777](https://github.com/amirali4602/persian-web-suite/actions/runs/52142819777) passed all seven jobs. PR #30 changed 18 files, recording all five canonical Figma file identities and linking app/root READMEs.
- No open PRs. Issue #2 remains open.
- Current main CI [52158106207](https://github.com/amirali4602/persian-web-suite/actions/runs/52158106207) is running on the exact current main SHA. Six jobs passed; Playwright smoke tests were still in progress at the latest poll. Recheck before reporting main CI complete.
- Sprint 1 Figma redesign remains the current priority by the user's latest explicit instruction. This supersedes older issue/commentary that treated redesign as deferred until later QA.
- Figma access is still rate-limited. Native Figma MCP `get_metadata` returned the Starter-plan tool-call-limit message. Composio `FIGMA_DISCOVER_FIGMA_RESOURCES` returned “Rate limit exceeded” for Chashni. The targeted fallback `FIGMA_GET_FILE_NODES` for the previously known Ketabkhane homepage node `2:2` returned HTTP 429. Stop all further Figma read/write retries until the rate limit plausibly resets.
- No screenshots were visually inspected and no canvas edits/redesigns were made. All five canonical file identities/URLs remain verified from earlier metadata reads; actual pages, frames, editable layer structure, content coverage, responsive states and visual quality remain unverified.
- Canonical files: Chashni `p1okJQINw7XaEWQQyMy4TV`; Cafe Negar `jXA9ic3ahFlTrqxMU761C0`; Ketabkhane `fa3m5wQe1LXHtM4I5NyiPy`; Pooshak `gKseHyMiRuhn5mdkP9dwgd`; Roydadino `ljgFHtRhlMkL9juzUbJXuU`. Never touch duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.
- Design directions: Chashni photography-led restaurant editorial; Pooshak bold fashion campaign/asymmetric grids; Ketabkhane search/catalogue-first bookstore; Cafe Negar minimal warm menu-focused café; Roydadino dynamic event discovery/date navigation/varied cards. Preserve Persian RTL, individual app identity and editable Figma layers.
- Keep Issue #2 open until every Figma hard acceptance criterion is verified and the user accepts all five designs.

## Current verified session — 2026-12-27

- PR #29 merged at `0c214845ebcca95a5415231a51909fa97cf6b603` from exact head `c1c5b6aca1e4263ffce76d7bc0634aa0ba303be9`; exact-head CI [52140516366](https://github.com/amirali4602/persian-web-suite/actions/runs/52140516366) passed 7/7. GitHub reported mergeable=true, mergeable_state=clean, draft=false; review submissions and review threads were empty.
- Post-merge main run [52141982261](https://github.com/amirali4602/persian-web-suite/actions/runs/52141982261) on exact main SHA `0c214845ebcca95a5415231a51909fa97cf6b603` was in progress at last check: six jobs passed and Playwright smoke tests were still running. Recheck before reporting main CI complete.
- Latest post-merge refresh showed no open PRs; Issue #2 remains open.
- All five intended Figma Design file identities and canonical URLs are now metadata-verified. Each app Figma README records the canonical URL, exact key, returned file name, owner role, editor type, link-access setting, metadata version and current blocker. Each app README and the root README link to the canonical design.
- Composio file-tree calls returned HTTP 429 for all five files. Native Figma MCP session creation succeeded, but native metadata access reported the Starter-plan tool-call limit. No screenshots were visually inspected and no canvas edits were completed. Actual page/layer coverage, editable structure, responsive states and visual quality remain unverified.
- User explicitly resumed Sprint 1 Figma work; this supersedes older “do not inspect/change Figma” instructions. Keep Issue #2 open. Do not touch duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

# Project State — Persian Web Suite

## Current session update — 2026-12-27

- Latest main: `9d1181ea0c3b9a063a916f9f48a71b381948b1de`; exact-main CI run [52132484749](https://github.com/amirali4602/persian-web-suite/actions/runs/52132484749) passed all 7/7 jobs.
- PR #14 merged at `218c19de740d90eeac28b5732371343df106ccdf` from exact head `cfd6df47c6e9d21ab42917884b4ceee97c5099d4`; exact-head CI [52081320448](https://github.com/amirali4602/persian-web-suite/actions/runs/52081320448) passed 7/7. No review submissions or review threads were recorded.
- PR #28 merged at current main; exact head `54edd2860bee43c4c6fd75bb681bce7a5742eda4`, exact-head CI [52132240883](https://github.com/amirali4602/persian-web-suite/actions/runs/52132240883) passed 7/7.
- Earlier main CI [52081132557](https://github.com/amirali4602/persian-web-suite/actions/runs/52081132557) passed 7/7 on `c57741f24a505a6034d354c35e643dfa4d2cc1a1`; this is historical, not the latest main SHA.
- No open PRs; Issue #2 remains open. Latest known main branch is `9d1181ea0c3b9a063a916f9f48a71b381948b1de`.
- User explicitly resumed Sprint 1 Figma work in the current request. This supersedes older handoff text saying not to inspect/call Figma until asked.
- Figma MCP metadata retry was blocked by the Starter-plan call limit. The active Composio Figma connection was also rate-limited (HTTP 429) for Chashni, Cafe Negar, Pooshak and Roydadino. Ketabkhane metadata and frame node `2:2` were retrieved successfully through Composio: file name “Persian Web Suite — Ketabkhane | Bookstore”, role owner, link access view, one page (“01 — Brand & Homepage”), one 1440×1120 homepage frame. The inspected frame contains a wordmark/navigation, hero copy, a visual placeholder and three discovery cards; no search field was present in the returned node tree. Mobile/responsive, detail, author/publisher, cart/checkout and inventory coverage were not verified. A render URL was returned but could not be opened for visual inspection. This is partial structural evidence only, not visual acceptance.
- No Figma canvas edits were made. Composio discovery exposed read/render and variable-management tools, but no editable frame/layer authoring action; Figma MCP canvas authoring remains blocked. Do not claim redesigns or canonical URLs.
- Keep Issue #2 open. Do not touch duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.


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

## Figma — inspection resumed; metadata verified, canvas inspection blocked

The user explicitly resumed Sprint 1 Figma inspection and redesign. Five separate intended Figma Design file identities and canonical URLs are metadata-verified; see each app's `design/figma/README.md`. Metadata reports owner role, `editorType=figma` and `link_access=view`.

Composio file-tree calls returned HTTP 429 for all five files. Native Figma MCP session creation succeeded, but metadata access hit the Starter-plan tool-call limit. No screenshots were visually inspected and no canvas edits were completed. Actual page/layer coverage, editable structure, responsive states and visual quality remain unverified. Do not claim completion; stop retries while rate-limited.

Design directions: Chashni photography-led restaurant editorial; Pooshak bold fashion campaign/asymmetric grids; Ketabkhane search/catalogue-first bookstore; Cafe Negar minimal warm menu-focused café; Roydadino dynamic event discovery/date navigation/varied cards. Preserve Persian RTL, app identity and editable layers. Keep Issue #2 open until all gates pass and user completes final visual acceptance.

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

## Authoritative next-session prompt

```text
Continue Persian Web Suite Sprint 1 Figma work:
https://github.com/amirali4602/persian-web-suite

CURRENT PRIORITY
Finish inspection, redesign and verification of the five existing Figma files. Do not close Issue #2 or start Sprint 2 until every Sprint 1 design gate passes and the user accepts all five designs.

LATEST VERIFIED GITHUB STATE — 2026-12-27
- PR #29 merged at 0c214845ebcca95a5415231a51909fa97cf6b603 from exact head c1c5b6aca1e4263ffce76d7bc0634aa0ba303be9.
- PR #29 exact-head CI run 52140516366 passed all seven jobs.
- GitHub confirmed PR #29 mergeable=true, mergeable_state=clean, draft=false; reviews and review threads were empty.
- Post-merge main run 52141982261 was in progress on exact main SHA 0c214845ebcca95a5415231a51909fa97cf6b603: six jobs passed and Playwright was still running. Recheck it.
- No open PRs after merge; Issue #2 remains open. Refresh all GitHub state before acting.

VERIFIED FIGMA FILES
- Chashni: https://www.figma.com/file/p1okJQINw7XaEWQQyMy4TV/Persian-Web-Suite-%E2%80%94-Chashni-Restaurant
- Cafe Negar: https://www.figma.com/file/jXA9ic3ahFlTrqxMU761C0/Persian-Web-Suite-%E2%80%94-Cafe-Negar-Caf%C3%A9
- Ketabkhane: https://www.figma.com/file/fa3m5wQe1LXHtM4I5NyiPy/Persian-Web-Suite-%E2%80%94-Ketabkhane-Bookstore
- Pooshak: https://www.figma.com/file/gKseHyMiRuhn5mdkP9dwgd/Persian-Web-Suite-%E2%80%94-Pooshak-Fashion
- Roydadino: https://www.figma.com/file/ljgFHtRhlMkL9juzUbJXuU/Persian-Web-Suite-%E2%80%94-Roydadino-Events
- All five metadata responses confirmed intended file names, owner role, editorType=figma and link_access=view. Exact versions and last-touched timestamps are in each app/design/figma/README.md.
- Composio FIGMA_GET_FILE_JSON returned HTTP 429 for all five files. Native Figma MCP create_session succeeded, but get_metadata reported Starter-plan tool-call limit. No screenshots were visually inspected; no canvas edits were completed. Do not repeatedly retry while rate-limited.
- A previous partial Ketabkhane structural inspection is documented in its Figma README, but does not constitute current full inspection or visual acceptance.
- Never touch duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos.

DESIGN REQUIREMENTS
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign, asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation, varied event cards.
- Preserve Persian RTL, each app's identity and genuinely editable layers. Make layouts genuinely different.

NEXT ACTIONS
1. Refresh live GitHub main SHA, open PRs, issues, branches and Actions; verify exact-SHA checks.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md and CONTRIBUTING.md.
3. Recheck Figma only after rate limits have plausibly reset. Use the verified keys; inspect one file at a time and stop immediately on 429.
4. Inspect all five files' pages, frames, hierarchy, screenshots, desktop/mobile and responsive states.
5. Redesign each file using Figma canvas authoring, preserving editable layers. Do not substitute variable-only operations for frame/layer authoring.
6. Verify structural and visual results. Update each Figma README with actual coverage and evidence; app README canonical links are already present.
7. Review every hard acceptance criterion in Issue #2. Keep it open until all five files pass. User performs final visual acceptance of all five apps together.
8. Start Sprint 2 only after user acceptance.

WORKING AGREEMENT
- JavaScript ES modules only; five independent applications and domain boundaries.
- Focused branches and PRs. Verify GitHub Actions against exact latest head SHA.
- Automatic merge only if all required checks pass, reviews are clean, no unresolved threads exist, GitHub confirms mergeability, and PR is non-draft/non-stale.
- Never claim unverified Figma changes, screenshots or coverage.
- Update project state and handoff docs after meaningful work.
- Always finish with a complete continuation prompt.
```
