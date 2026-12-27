# Persistent Project Context — Persian Web Suite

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


This file preserves product, technical, design and workflow context. Read it with PROJECT_STATE.md and docs/CHATGPT_HANDOFF.md before development.

## Vision and products
One monorepo containing five independently developed Persian-first apps. Each owns its domain, backend, database schema, UI, visual identity, tests, docs and separate editable Figma file. Never turn them into five recolored versions of one template.

1. چاشنی (restaurant): discovery, restaurant profiles, menus, reservations, customer orders, tracking, reviews, kitchen tickets and operations. Premium, dark/elegant and food-photography-led.
2. کافه‌نگار (café): QR table menu, mobile ordering, drink customization/extras, order status, barista queue, table operations and loyalty. Warm, minimal, tactile/editorial.
3. کتاب‌خانه (bookstore): catalog/search, book detail, author/publisher profiles, cart/checkout, inventory, reading lists and reviews. Literary/editorial, spacious and typography-led.
4. پوشاک (fashion): collections, campaigns, product galleries, size/color variants, stock, cart/checkout and order tracking. Bold fashion-editorial.
5. رویدادینو (events): event discovery, venue/seat selection, booking, QR tickets, organizer dashboard and attendee check-in. Vibrant and event-led.

## Technology and boundaries
- JavaScript ES modules only; no TypeScript, Go or Python backend.
- React + Vite; Node.js 22+ + Express; PostgreSQL + Prisma; REST/OpenAPI.
- Vitest + React Testing Library, Node test runner/Supertest, Playwright, ESLint, Prettier, Docker Compose, GitHub Actions.
- Each app owns frontend routing/layout, backend routes/services, domain rules, Prisma schema, API docs, fixtures, tests, styles/tokens, README and Figma file. Shared packages are generic tooling only.
- Each app uses its own PostgreSQL schema. Compose starts PostgreSQL 16 and initializes restaurant, cafe, bookstore, fashion and events schemas.
- Root `npm run dev` starts all five APIs and five Vite frontends with prefixed logs.
- `/api/health` is liveness; `/api/health/ready` runs real Prisma `SELECT 1`, returning 503 when unavailable.

## Persian-first UX
Persian is primary. Set document lang/dir, use CSS logical properties, accessible semantic controls, keyboard operation and responsive desktop/mobile layouts. Handle mixed Persian/Latin identifiers, email, phone, numbers, prices, forms and tables deliberately.

## Figma is mandatory
Each app needs a separate editable Figma Design file, not one shared file and not a recolored common template. Required contents include app-specific brand/cover, IA, key customer/operations flows, desktop/mobile layouts, unique design system/tokens/components, RTL/responsive/accessibility states.
- چاشنی: discovery/menu/item, reservation, checkout/order tracking, kitchen operations.
- کافه‌نگار: QR flow, mobile menu, drink customization, table order/status, barista queue, loyalty.
- کتاب‌خانه: catalog/discovery, book detail, author/publisher, cart/checkout, reading lists/reviews, inventory.
- پوشاک: collections/campaigns, gallery/variants, cart/checkout, tracking, inventory/catalog admin.
- رویدادینو: discovery, event detail, seat selection, ticket checkout, QR ticket, check-in, organizer dashboard.
Never claim a file exists or is complete until canonical URL/key and actual page/layer contents are verified.

## Current Figma access limitation

The user supplied known keys for all five existing files, but these remain user-provided identifiers until metadata confirms them. A Figma session was created on 2026-12-27; the first metadata read was rejected by the Figma MCP Starter-plan tool-call limit. No metadata, page inventory, screenshot or edits were obtained. Do not ask the user to resend keys or URLs. Retry metadata access at the start of the next continuation. Do not touch the older duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

Known keys: Chashni `p1okJQINw7XaEWQQyMy4TV`; Cafe Negar `jXA9ic3ahFlTrqxMU761C0`; Ketabkhane `fa3m5wQe1LXHtM4I5NyiPy`; Pooshak `gKseHyMiRuhn5mdkP9dwgd`; Roydadino `ljgFHtRhlMkL9juzUbJXuU`.

Distinct design directions: Chashni — photography-led restaurant editorial; Pooshak — bold fashion campaign/asymmetric grids; Ketabkhane — search/catalogue-first bookstore; Cafe Negar — warm minimal menu-focused café; Roydadino — dynamic event discovery/date navigation/varied event cards. Preserve Persian RTL, product identity and editable layers. Verify every change and record canonical links, page inventories, screenshots and gaps in each app's Figma README and link verified files from app READMEs.

## Sprint plan
0. Foundation — completed.
1. Five app foundations + five verified Figma files — engineering foundation merged; Figma gate remains open.
2. Customer MVP journeys.
3. App-specific workflows and persistence.
4. Independent role-aware operations dashboards.
5. Appropriate advanced capabilities.
6. Security, RTL/accessibility, responsive QA, integration/E2E and Figma implementation review.
7. Documentation, demos, deployment guides and portfolio presentation.

## Current engineering evidence and gaps
- PR #9 merged database readiness, Docker Compose, schemas, ten-service orchestration, frontend/API/DB tests, Playwright smoke tests and dependency audits.
- CI exact-head run 52022138141 passed all seven jobs on PR #9 head 8bc55af8a5c73d40c4c9b363c2be65d81168dd63.
- PR #10 exact-head run 52023716322 passed all seven jobs on head 3547f8a36a5f62cd5a39a44f1d6641d02b455ebc; post-merge main run 52023956685 passed on 33a28d2e58def9ebaf98213e81aad03b01d654c0.
- Each frontend currently has three shallow shell tests. Playwright has five app smoke cases for lang/dir, main/h1 visibility and API liveness; no full customer journeys/mobile/accessibility coverage yet.
- CI runs `npm audit --audit-level=high` for root, each frontend and backend. Passing runs are recorded, but detailed advisory reports/counts are not preserved.
- CI exercises PostgreSQL startup/schema initialization and readiness success paths. No local Docker runtime test was performed in the latest session.
- A missing readiness failure-path test was found. PR #11 adds five DB-independent tests for 503/disconnected while liveness stays 200. Check latest exact PR head and Actions before merge.

## Current GitHub snapshot (2026-12-27; always refresh)

- Main: `c57741f24a505a6034d354c35e643dfa4d2cc1a1`, PR #13 squash merge.
- PR #13 merged from exact head `f7bc3221256a37faf328dc1ed814170d79afa014`; exact-head CI run 52031181546 passed all seven jobs.
- Previous main run 52031018557 passed all seven jobs on `4c465ba3cdf7566540eaf61d96091631e93f7afb`.
- New post-merge main CI was queued on `c57741f24a505a6034d354c35e643dfa4d2cc1a1`; refresh and verify all seven jobs before treating the merge SHA as validated.
- No open PRs; issue #2 open; issue #1 closed. PR #11, #12 and #13 are merged.
- Figma metadata remains blocked by the Starter-plan tool-call limit; no metadata/screenshots/edits were obtained.

## Working agreement
- Refresh live GitHub state and exact-head Actions before every session.
- Read source-of-truth docs, relevant ADRs, all app READMEs and Figma handoffs before coding.
- Use focused branches/PRs; update durable state docs after milestones.
- User authorizes auto-merge only with passing CI on latest exact head, clean review/no unresolved threads/material risks, GitHub mergeability/no conflicts, and non-draft/non-stale status.
- Never merge failing, stale, conflicted, draft or unverified work.
- Visual/manual acceptance is reserved for late QA/polish; user reviews all five apps together.
- Every session must end with a complete ready-to-copy continuation prompt stored in PROJECT_STATE.md and docs/CHATGPT_HANDOFF.md and included in the final response.
