# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering complete; Figma redesign deferred | Five independent app foundations and CI coverage are merged. Figma metadata/contents remain unverified and issue #2 stays open. Per the user's instruction, continue using existing designs and revisit them later. |
| 2 — Customer MVP | Completed | All five frontend customer prototypes merged: Chashni (#15), Cafe Negar (#17), Ketabkhane (#19), Pooshak (#21), Roydadino (#22). All exact-head CI runs passed seven jobs, including five-app Playwright. State is in-memory; persistence/integrations are Sprint 3. |
| 3 — Domain workflows | In progress | PR #24 adds persisted Chashni restaurant/menu catalogue and reservation creation with real PostgreSQL integration. Next: seed data and connect the Chashni frontend. Then implement independent domain slices for Cafe Negar, Ketabkhane, Pooshak and Roydadino. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma implementation review. |
| 7 — Delivery | Not started | Deployment, demos and portfolio presentation. |

## Verified GitHub snapshot — 2026-12-27 (refreshed after PR #24)

- Main: 6b32d787167199d5a85e2a552729b4e6ec5cd2b3 (PR #25 documentation merge).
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
- PR #25 exact head 965965952c7cc246468dbaa9fe50d924cf16e248; run 52120057231 passed 7/7; merge 6b32d787167199d5a85e2a552729b4e6ec5cd2b3.
- Post-merge main runs 52117159857, 52117669399, 52118003165 and 52119449506 passed all seven jobs on exact merge SHAs; latest main run 52120271633 passed all seven jobs on exact SHA 6b32d787167199d5a85e2a552729b4e6ec5cd2b3.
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


## Sprint 2 implementation evidence — complete

- Chashni PR #15: search, category filters, restaurant/menu details, in-memory basket and demo reservation; five interaction tests.
- Cafe Negar PR #17: QR table query, menu search/filter, drink customization and demo table order; five interaction tests.
- Ketabkhane PR #19: search, filters, sorting, book details, reading list, basket and demo checkout; seven interaction tests.
- Pooshak PR #21: campaign/collections, product variants, wishlist, basket and demo checkout; seven interaction tests.
- Roydadino PR #22: Persian date navigation, event search/categories, favorites, ticket type/quantity, basket and demo checkout; seven interaction tests.
- All five exact-head PR runs passed seven jobs each; the five-app Playwright smoke suite passed.
- PR #18 fixed multi-app API startup by using stable backend start scripts rather than watch mode.
- All five apps are frontend-only prototypes. API persistence, domain rules, real reservations, POS/barista, inventory, payment/shipping, ticket issuance and check-in remain Sprint 3 work.

## Sprint 3 — in progress

- PR #24: persisted Chashni restaurant catalogue and branch/menu details; validated reservation creation; PostgreSQL integration test verifies the records were persisted and cleans up.
- CI now runs Prisma db push for each isolated app schema before integration tests.
- Next: add deterministic seed data and connect the Chashni frontend catalogue/menu and reservation form to the new API. Add API/frontend integration tests.
- Remaining Chashni domain work includes capacity/conflict checks, authentication, order persistence, payment and notifications.
- Then implement separate backend/domain slices for Cafe Negar, Ketabkhane, Pooshak and Roydadino. Preserve app-domain independence.