# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering complete; Figma redesign deferred | Five independent app foundations and CI coverage are merged. Figma metadata/contents remain unverified and issue #2 stays open. Per the user's instruction, continue using existing designs and revisit them later. |
| 2 — Customer MVP | In progress | PR #15 Chashni discovery/menu/basket/demo reservation; PR #17 Cafe Negar QR menu/customization/table order; PR #19 Ketabkhane search/catalogue/details/reading list/basket/demo checkout. Next: Pooshak and Roydadino. |
| 3 — Domain workflows | Not started | App-specific business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma implementation review. |
| 7 — Delivery | Not started | Deployment, demos and portfolio presentation. |

## Verified GitHub snapshot — 2026-12-27 (refreshed after PR #19)

- Main: `2679cb02b74f7046acdf074bbd9d6473b804d667` (PR #19 squash merge).
- PR #14 exact head `cfd6df47c6e9d21ab42917884b4ceee97c5099d4`; run 52081320448 passed all seven jobs; merge commit `218c19de740d90eeac28b5732371343df106ccdf`.
- PR #15 exact head `7458ff8582695de214a08e851b66065db8b54f4a`; run 52113841395 passed all seven jobs; merge commit `6d53969960b1664a7e462e7d0c3c93e9a7e46877`.
- PR #18 exact head `4f1120c81663d993763c8968c8492e6069c3cac5`; run 52114850755 passed all seven jobs; merge commit `4395dfab82b0da250e68c2e5123f0316e6d62a6c`.
- PR #17 exact head `9ebe6d7102d8eee063babfb02feb0d575caf9e9`; run 52114918609 passed all seven jobs; merge commit `349782ed141f7af9930ca3fc301e9f4d2edb2dd5`.
- PR #16 exact head `e2e3f34140b94d4e366f753232c04af7dbf47ff5`; run 52115475408 passed all seven jobs; merge commit `274832f753bf0464b2d8c83ae447d75c6d9dda1b`.
- PR #19 exact head `66f374356fabd85c02aeb748b5ccedd508131dd2`; run 52115929168 passed all seven jobs; merge commit `2679cb02b74f7046acdf074bbd9d6473b804d667`.
- Main post-PR16 CI run 52115846509 and latest main CI run 52116231440 passed all seven jobs on exact SHAs 274832f753bf0464b2d8c83ae447d75c6d9dda1b and 2679cb02b74f7046acdf074bbd9d6473b804d667 respectively.
- PR #13/#14/#15 post-merge main runs 52081132557/52113238864/52114039980 passed all seven jobs; PR #17 post-merge main run 52115327285 passed all seven jobs.
- No open PRs at the last live check. Issue #1 closed; issue #2 remains open.

## Sprint 1 implementation evidence

- Five separate React/Vite frontends, Express APIs, Prisma schemas, OpenAPI descriptions and environment examples.
- PostgreSQL 16 Compose with five isolated schemas.
- Liveness `/api/health`; readiness uses real Prisma `SELECT 1` at `/api/health/ready`, 503 on failure.
- Root `npm run dev` starts all ten frontend/API services.
- Per-app Vitest/RTL tests, API tests, real PostgreSQL integration tests and Playwright smoke tests.
- Five database-independent readiness failure tests added by PR #11: HTTP 503 on readiness query rejection while liveness remains HTTP 200.
- CI per app runs frontend tests/build, frontend audit, Postgres startup/schema initialization, backend tests, backend audit and Prisma validation. Browser job runs five-app smoke tests and root tooling audit.
- PR #11 exact-head and post-merge main runs passed all seven jobs.
- Frontend coverage remains shallow (three shell assertions per app). Playwright checks lang/dir, visible main/h1 and API liveness, not full customer journeys/mobile/accessibility.
- Audit commands use `npm audit --audit-level=high`; passing runs are verified, but detailed advisory reports/counts are not retained.
- No local Docker/runtime test was performed in this session.

## Figma — outstanding hard acceptance gate (redesign deferred)

User-provided known keys:
- Chashni: `p1okJQINw7XaEWQQyMy4TV`
- Cafe Negar: `jXA9ic3ahFlTrqxMU761C0`
- Ketabkhane: `fa3m5wQe1LXHtM4I5NyiPy`
- Pooshak: `gKseHyMiRuhn5mdkP9dwgd`
- Roydadino: `ljgFHtRhlMkL9juzUbJXuU`

The metadata retry on 2026-12-27 was blocked by the Figma MCP Starter-plan tool-call limit. No file metadata, page inventory, screenshot or edit was returned. Keys are user-provided; canonical links and file contents remain unverified. The user explicitly instructed continuing with existing designs and changing/refining them later. This defers redesign but does not close issue #2 or establish Figma acceptance. Do not touch older duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

When Figma access is available, inspect all five files and redesign them as distinct products:
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation and varied event cards.

Vary header proportions, hierarchy, grids, carousel counts, navigation and image treatments. Preserve Persian RTL, app identity and editable layers. Verify changes and update each Figma README with canonical references, page inventory, actual design coverage and gaps. Do not claim edits without Figma evidence.

## Remaining Sprint 1 acceptance

1. Retry metadata and screenshot access for all five supplied Figma keys.
2. Redesign and verify the five existing files; do not create duplicates or touch the older Chashni duplicate.
3. Update all five Figma READMEs and app README links with verified canonical references and actual coverage.
4. Review remaining acceptance criteria and engineering gaps.
5. Close issue #2 only after every hard acceptance requirement passes.
6. Visual/manual acceptance remains reserved for the user, who will review all five apps together.
7. Per the user's explicit instruction, Sprint 2 customer journey implementation may proceed using the current designs while Figma redesign/verification is deferred. Keep issue #2 open until its hard Figma gates pass.


## Sprint 2 implementation evidence

- PR #15 merged at `6d53969960b1664a7e462e7d0c3c93e9a7e46877`.
- Chashni: restaurant search, category filters, sample restaurant cards, menu detail dialogs, in-memory basket with quantity controls, demo reservation request and confirmation.
- Five focused React Testing Library tests cover RTL discovery, category filtering, search, basket and reservation.
- Exact-head CI run [52113841395](https://github.com/amirali4602/persian-web-suite/actions/runs/52113841395) passed all seven jobs, including all five app checks and Playwright.
- Explicit prototype limitations: no API persistence, real reservation integration or payment processing.
- PR #17: Cafe Negar QR table identification, menu search/category filters, drink customization, live price calculation, in-memory table basket and demo barista confirmation. Five interaction tests; exact-head run 52114918609 passed all seven jobs.
- PR #18: root orchestrator now starts backend APIs through stable `start` scripts to avoid Node watch restart races; exact-head run 52114850755 passed all seven jobs including five-app Playwright.
- Both app customer journeys are frontend-only prototypes; no API persistence, live reservation/POS integration or payment processing is claimed.
- PR #19: Ketabkhane search by title/author/publisher/subject, genre filters, sort options, book details (ISBN/stock/publisher/synopsis), wishlist, in-memory basket and demo checkout. Seven interaction tests; exact-head CI 52115929168 passed all seven jobs.
- All three app journeys remain frontend-only prototypes. No API persistence, real reservation/POS integration, payment, inventory reservation or shipping is claimed.
- Next: Pooshak fashion collections/product variants and wishlist/cart; then Roydadino event discovery, date navigation and ticket selection.
