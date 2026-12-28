## Live engineering update — 2026-12-28 (cross-app public write rate limits merged)

- PR #44 merged by squash at main SHA `812ebb1d6eb00f2ceb49465c76ade554bef237e4`.
- Exact PR head `efa56e18654137b53c1dc99bffa215e0d3f02f27`; exact-head CI run [52259574293](https://github.com/amirali4602/persian-web-suite/actions/runs/52259574293) passed all seven jobs.
- Post-merge main CI run [52259916339](https://github.com/amirali4602/persian-web-suite/actions/runs/52259916339) was queued on the exact merge SHA; refresh its final status before calling post-merge verification complete.
- Added per-app bounded in-memory IP rate limiters to all public reservation/order/ticket-booking POST routes: default 20 requests per IP per 60 seconds, configurable with `PUBLIC_WRITE_RATE_LIMIT_MAX` and `PUBLIC_WRITE_RATE_LIMIT_WINDOW_MS`. `TRUST_PROXY_HOPS` configures controlled reverse-proxy hops.
- All five backend suites test 429 responses and retry headers; OpenAPI 429 responses and per-app README operational notes are updated. Read-only routes remain unaffected.
- Limitation: in-memory limits reset on restart and are not shared across instances; multi-instance production requires a shared store. This is not a distributed production rate-limiting solution.
- PR #43 docs handoff and PR #42 Roydadino are merged and their exact-head/post-merge CI runs passed 7/7. Issue #2 remains open/deferred. No Figma changes.
- Next audit focus: idempotency and retry safety for public writes, plus CORS configuration review. All five core app workflows are present and designs remain unchanged.

## Authoritative next-session prompt

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

USER RULES
- Preserve the existing five visual designs. Do not inspect, edit or redesign Figma unless explicitly asked.
- Keep five independent Persian-first JavaScript ES module applications and RTL.
- No TypeScript and no shared business UI/domain abstractions.
- Continue autonomous implementation; automatic merge is authorized only after all documented gates pass.
- Verify every CI result against the exact current commit SHA.
- End every session with a complete ready-to-copy continuation prompt.

MANDATORY FIRST ACTIONS
1. Refresh live main SHA, open PRs, issues, branches and Actions.
2. Verify post-merge main CI run 52259916339 on exact merge SHA
   812ebb1d6eb00f2ceb49465c76ade554bef237e4. It was queued at last refresh.
3. Read all seven project documents:
   PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md,
   docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md,
   CONTRIBUTING.md.
4. Confirm PR #44 is merged and issue #2 remains open/deferred.
5. Do not use Figma tools.

LATEST VERIFIED MILESTONE
- PR #44 (cross-app public write rate limiting) merged by squash at
  812ebb1d6eb00f2ceb49465c76ade554bef237e4.
- Exact PR head: efa56e18654137b53c1dc99bffa215e0d3f02f27.
- Exact-head CI run 52259574293 passed all seven jobs.
- All five backend test suites include rate-limit coverage; frontend tests,
  builds, audits, Prisma validation and five-app Playwright also passed.
- Post-merge main CI run 52259916339 was queued on the exact merge SHA;
  refresh before claiming post-merge verification is complete.
- PR #43 docs handoff merged at 47463f9660b2ba3b0396eb6871d935a9e49dd335;
  exact-head CI 52258458596 and post-merge main CI 52258811485 both passed 7/7.
- PR #42 Roydadino merged at 2b0e24798d22e720d8de89ebd4ba164dd763b7ca;
  exact-head CI 52257900110 and post-merge main CI 52258305582 both passed 7/7.
- Issue #2 remains open/deferred. Preserve all designs; no Figma work.

RATE-LIMIT IMPLEMENTATION
- Added independent app-local `src/rate-limit.js` middleware to all five APIs.
- Applied only to public write routes:
  Chashni reservations and orders; Cafe Negar orders; Ketabkhane orders;
  Pooshak orders; Roydadino ticket bookings.
- Default: 20 writes per client IP per 60 seconds.
- Environment configuration: PUBLIC_WRITE_RATE_LIMIT_MAX,
  PUBLIC_WRITE_RATE_LIMIT_WINDOW_MS and TRUST_PROXY_HOPS.
- Returns 429 RATE_LIMITED with Retry-After and RateLimit headers.
- Read-only catalogue and health routes are not rate limited.
- Tests verify the limit and that health reads remain available.
- OpenAPI contracts now document 429 responses; each app README documents
  configuration and operational caveats.
- Important limitation: limiter is bounded process-local memory, resets on
  restart and is not shared across instances. Multi-instance production
  needs a shared store (such as Redis). Configure proxy hops only for
  controlled reverse proxies; direct access uses 0.

COMPLETED CORE WORKFLOWS
- Chashni: database-backed restaurants/menus, reservations, orders,
  server-authoritative totals and private bearer-token order tracking.
- Cafe Negar: QR/table menu, item-specific modifiers, transactional
  server-priced unpaid orders.
- Ketabkhane: persisted catalogue and transactional server-priced checkout.
- Pooshak: persisted products, size/color variants, stock and checkout.
- Roydadino: persisted events, ticket capacity, reservations and unique
  per-ticket bearer QR tokens. No attendee check-in or redemption API.
- Each app remains independent and retains its distinct Persian RTL design.
- No payment gateway or unauthenticated staff/organizer mutation APIs.

NEXT FOCUS: IDEMPOTENCY AND RETRY-SAFETY AUDIT
1. Verify run 52259916339 first.
2. Inspect all five public POST flows and frontend retry/error handling.
3. Determine whether network retries/double-clicks can create duplicate
   reservations, orders or ticket bookings.
4. Compare app-specific schema and response patterns; do not assume one
   common design fits every app.
5. Design idempotency keys and safe replay semantics, including payload
   mismatch handling, transaction boundaries, key expiry/retention and
   response privacy.
6. Implement one bounded app-specific slice first, with real PostgreSQL
   integration tests and frontend regression coverage. Expand only after
   validating the approach.
7. Also record CORS defaults as an audit item. CORS is not authentication;
   don't claim it protects APIs from non-browser clients.
8. Do not add payment gateways, public deployment or staff mutations.
9. Update all seven docs after a meaningful milestone.
10. Open a focused PR; verify all seven jobs on exact latest head.
11. Merge only when exact-head CI is 7/7, reviews/threads clean, mergeability
    confirmed, PR non-draft/non-stale and not behind main.
12. Verify post-merge main CI.

GITHUB MERGE GATES
- No merge with pending, failed, stale or incomplete exact-head CI.
- Reviews must be clean; no unresolved review threads or material risks.
- PR must be mergeable, conflict-free, non-draft and not behind main.
- Verify the exact merge SHA's main CI after merging.

WORKING AGREEMENT
- Five independent JavaScript ES module apps, Persian-first RTL.
- Preserve each app's distinct visual identity.
- No Figma access/work unless explicitly requested.
- No TypeScript.
- No unauthenticated staff/organizer mutations.
- No invented payment, shipping, QR scan or organizer integrations.
- Update project docs and handoff prompt every milestone.
```

## Live engineering update — 2026-12-28 (Roydadino merged)

- PR #42 merged by squash at main SHA `2b0e24798d22e720d8de89ebd4ba164dd763b7ca`.
- Exact PR head `6ea4170267b07736f5b03d8f7f67bbc7a79a8234`; exact-head CI run [52257900110](https://github.com/amirali4602/persian-web-suite/actions/runs/52257900110) passed all seven jobs.
- Post-merge main CI run [52258305582](https://github.com/amirali4602/persian-web-suite/actions/runs/52258305582) was queued on the exact merge SHA; refresh its final status before calling post-merge verification complete.
- PR #41 docs handoff merged at `19f761d68c74d75fb5ff9c92ac1a1f32cdf03205`; exact-head CI 52254560390 and post-merge main CI 52257014261 both passed 7/7.
- Roydadino now has a PostgreSQL-backed event catalogue, organizer/venue/ticket data, repeatable seed, search/filter/detail APIs, transactional capacity-reserving bookings, immutable ticket snapshots and one unique random bearer QR token per ticket. Reservations remain unpaid. No payment gateway, organizer dashboard, staff mutation, ticket lookup or attendee check-in route exists.
- Existing event-led Persian RTL design preserved. Favorites and pre-checkout basket remain browser-only. One booking covers one event. No Figma files were inspected or changed; issue #2 remains open/deferred.
- Core database-backed workflows now exist across all five app domains. Next focus is an evidence-based cross-application quality and production-readiness audit, followed by one bounded high-impact fix.

## Authoritative next-session prompt

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

USER RULES
- Preserve the existing five visual designs. Do not inspect, edit or redesign Figma unless explicitly asked.
- Keep five independent Persian-first JavaScript ES module applications and RTL.
- No TypeScript and no shared business UI/domain abstractions.
- Continue autonomous implementation; user authorizes automatic PR merge only after every documented gate passes.
- Verify every CI result against the exact current commit SHA.
- End every session with a complete ready-to-copy continuation prompt.

MANDATORY FIRST ACTIONS
1. Refresh live main SHA, open PRs, issues, branches and Actions.
2. Verify post-merge main CI run 52258305582 on exact merge SHA
   2b0e24798d22e720d8de89ebd4ba164dd763b7ca. It was queued at last refresh.
3. Read all seven project documents:
   PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md,
   docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md,
   CONTRIBUTING.md.
4. Confirm PR #42 is merged and issue #2 remains open/deferred.
5. Do not use Figma tools.

LATEST VERIFIED MILESTONE
- PR #42 (Roydadino persisted event ticket booking) merged by squash at
  2b0e24798d22e720d8de89ebd4ba164dd763b7ca.
- Exact PR head: 6ea4170267b07736f5b03d8f7f67bbc7a79a8234.
- Exact-head CI run 52257900110 passed all 7/7 jobs.
- It includes events frontend tests/build, backend tests with real PostgreSQL,
  schema validation, event seed, dependency audit and five-app Playwright.
- Playwright verified seeded event discovery, ticket selection, two-ticket
  booking, booking reference and unpaid status.
- Post-merge main CI run 52258305582 was queued on the exact merge SHA;
  refresh before claiming post-merge main CI passed.
- PR #41 documentation handoff merged at 19f761d68c74d75fb5ff9c92ac1a1f32cdf03205.
  Its exact-head CI run 52254560390 passed 7/7; post-merge main CI 52257014261
  passed 7/7 on that exact SHA.
- Issue #2 remains open as deferred Figma audit. Preserve all designs.

ROYDADINO IMPLEMENTATION
- PostgreSQL/Prisma-backed Organizer, Venue, Event, TicketType, Booking and
  BookingTicket models.
- Six deterministic events, organizer and venue records, ticket types.
- Repeatable seed upserts event metadata but never resets mutable availableCount.
- Public event list/search/filter by category/date/city, plus detail endpoint.
- Booking accepts customer name/email and ticket type IDs/quantities only.
- Server validates event ownership, quantity limits and remaining capacity;
  calculates authoritative totals and atomically decrements availability in
  a serializable PostgreSQL transaction.
- Persisted booking and immutable ticket snapshots.
- One cryptographically random unique bearer QR token per ticket.
- Reservations are reserved/unpaid. No payment gateway, organizer dashboard,
  staff mutation endpoint, ticket lookup or attendee check-in/redemption route.
- Existing vibrant Persian RTL design preserved and API-connected.
- Favorites and pre-checkout basket remain browser-only; one booking is for
  one event to keep each reservation atomic.
- Backend unit and PostgreSQL integration tests, frontend regression tests,
  OpenAPI and five-app Playwright booking scenario.
- CI seeds events for app integration and browser workflows.
- Root dev orchestration isolates the events PostgreSQL schema.

NEXT FOCUS: CROSS-APPLICATION QUALITY AND PRODUCTION-READINESS AUDIT
1. First verify the queued post-merge main CI run.
2. Inspect all five app implementations, APIs, schemas, README/OpenAPI,
   seed scripts, security controls and tests.
3. Build an evidence-based gap matrix across:
   - server-side validation and authoritative pricing/stock/capacity;
   - concurrency and idempotency/retry behaviour;
   - customer data exposure and booking/order lookup privacy;
   - authentication boundaries for staff/organizer operations;
   - CORS, rate limiting, error handling and security headers;
   - accessibility, keyboard/dialog behavior, responsive RTL UX;
   - deterministic seeds, database isolation and CI reliability;
   - OpenAPI accuracy and operational setup docs.
4. Do not add payment gateways or claim payment integration.
5. Do not expose unauthenticated staff/organizer mutations.
6. Do not start a public deployment or add production credentials.
7. Choose one high-impact, bounded issue from the audit and implement it
   on a focused branch with tests. Keep each app domain independent.
8. Add regression tests and update CI if needed.
9. Update all seven docs after the next milestone.
10. Open a PR and verify all seven jobs on the exact latest head.
11. Merge only when exact-head CI is 7/7, reviews and threads are clean,
    GitHub confirms mergeability/no conflicts, and the PR is non-draft/non-stale.
12. Verify post-merge main CI.

GITHUB MERGE GATES
- No merge with pending, failed, stale or incomplete exact-head CI.
- Reviews must be clean; no unresolved review threads or material risks.
- PR must be mergeable, conflict-free, non-draft and not behind main.
- Verify the exact merge SHA's main CI after merging.

WORKING AGREEMENT
- Five independent JavaScript ES module apps, Persian-first RTL.
- Preserve each app's distinct visual identity.
- No Figma access/work unless explicitly requested.
- No TypeScript.
- No unauthenticated staff mutations.
- No invented payment, shipping, QR scan or organizer integrations.
- Update project docs and handoff prompt every milestone.
```

## Live sprint status — 2026-12-28

- PR #39 merged at `286231c009775f1fcd9bdc43f16a0c00b6792d6d`; exact-head CI and post-merge main CI passed 7/7.
- PR #40 (Pooshak Fashion) merged at `2ce9519c31e636ce546a245102f1559463f8ec8c`.
- PR #40 exact-head CI run 52254031027 passed all seven jobs on `4d63ce95c529665db48a7da02cc13bf5a34fc30e`.
- Post-merge main CI run 52254423645 was queued at last refresh; verify exact merge SHA before closing the sprint.
- Pooshak catalogue, variant stock/pricing, repeatable seed, APIs, transactional received/unpaid checkout, immutable order snapshots, frontend integration and CI/browser coverage are implemented.
- Existing five designs remain unchanged. No Figma inspection/modification; issue #2 stays deferred.

## Live sprint status — 2026-12-28

- PR #39 merged at `286231c009775f1fcd9bdc43f16a0c00b6792d6d`; exact-head run 52252451192 and post-merge main run 52253147122 both passed 7/7.
- Current sprint target: Pooshak Fashion database-backed catalogue and checkout (PR #40).
- PR #40 latest head: `8f9b3a6c331cc16449dd049640d29447ee728b49`. Backend schema/seed/API, frontend integration, unit/integration tests, OpenAPI and CI changes are in place.
- First PR40 CI on prior head `83c5343ca6811c97c337355e88b7ae0937799fb6`: six jobs passed; Playwright failed because it expected a specific first variant. Variant sorting and test selection were fixed; exact latest head must be rechecked.
- Do not merge until all seven jobs pass on exact latest head and other merge gates are clean. Existing designs unchanged; no Figma inspection/modification.

## Live engineering update — 2026-12-28 (Ketabkhane merged)

- PR #38 is merged by squash at main SHA `24b60def7ccddcb5fbab289c1ab2f94b024c0904`, from exact PR head `89efdbe160f7e08f89c46304c09713f0db59ed0f`.
- PR #38 exact-head CI run [52252043957](https://github.com/amirali4602/persian-web-suite/actions/runs/52252043957) passed all seven jobs. This included bookstore frontend tests/build, PostgreSQL schema application and seed, backend tests and real PostgreSQL checkout integration, dependency audits, Prisma validation and five-app Playwright checkout.
- Post-merge main CI run [52252332873](https://github.com/amirali4602/persian-web-suite/actions/runs/52252332873) was queued on exact merge SHA `24b60def7ccddcb5fbab289c1ab2f94b024c0904`; refresh before reporting main green.
- Ketabkhane now has a relational database-backed catalogue, deterministic seed, category/search/filter/sort/detail APIs, server-priced transactional checkout, stock validation and immutable order snapshots. Orders are received/unpaid. No payment gateway, shipping integration, customer order lookup, staff inventory route or unauthenticated staff mutation exists. Reading list remains browser-only.
- The initial Playwright run failed because PostgreSQL was not ready before Prisma schema push. The root cause was fixed with an explicit readiness wait; exact-head run 52252043957 passed 7/7 after that fix.
- Existing five designs remain unchanged. No Figma inspection or changes. Issue #2 remains open/deferred.
- Next app-domain target: Pooshak fashion.

## Authoritative next-session prompt

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

USER INSTRUCTIONS
- Preserve the existing five designs. Do not inspect, edit or redesign Figma unless explicitly asked.
- Keep five independent Persian-first JavaScript ES module applications and RTL.
- Continue autonomous engineering. Never merge without all documented gates.
- JavaScript only; no TypeScript and no shared business UI/domain abstractions.

MANDATORY FIRST ACTIONS
1. Refresh live main SHA, open PRs, issues, branches, Actions and exact-head CI.
2. Verify post-merge main CI run 52252332873 against exact SHA 24b60def7ccddcb5fbab289c1ab2f94b024c0904; refresh status first.
3. Read all seven project docs: PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md and CONTRIBUTING.md.
4. Confirm PR #38 remains merged and issue #2 remains open/deferred.
5. Do not use Figma tools.

LATEST VERIFIED MILESTONE
- PR #37 merged at 8e0962dea7cb567232151bcab8e29b30e7afdc96; exact-head CI run 52248490020 passed 7/7.
- Post-merge main CI run 52250721441 passed 7/7 on 8e0962dea7cb567232151bcab8e29b30e7afdc96.
- PR #38 merged by squash at 24b60def7ccddcb5fbab289c1ab2f94b024c0904 from exact head 89efdbe160f7e08f89c46304c09713f0db59ed0f.
- PR #38 exact-head CI run 52252043957 passed all seven jobs. Bookstore frontend tests/build, backend unit tests, real PostgreSQL catalogue/checkout integration, dependency audits, Prisma validation and five-app Playwright checkout all passed.
- Post-merge main CI run 52252332873 was queued on exact merge SHA 24b60def7ccddcb5fbab289c1ab2f94b024c0904; verify it first.
- Issue #2 remains open as deferred Figma audit. Preserve all five designs and do not use Figma.

KETABKHANE COMPLETED
- Relational Prisma/PostgreSQL models for books, authors, publishers, categories, orders and immutable order items.
- Deterministic idempotent seed for eight books, eight authors, seven publishers and six categories; reruns update catalogue metadata without resetting mutable stock.
- Read-only category, catalogue search/filter/sort and book-detail APIs.
- Checkout submits only book IDs and quantities; server validates customer contact and quantities, reads authoritative prices, atomically decrements stock and creates order plus immutable snapshots in a serializable transaction.
- Orders are received/unpaid. No payment gateway, shipping integration, customer order lookup, staff inventory endpoint or unauthenticated staff mutation.
- Existing Persian RTL search-first storefront retained and connected to the API. Reading list remains browser-only; basket stays client-side until checkout.
- Added backend unit tests, PostgreSQL integration, frontend regression, OpenAPI and Playwright checkout tests.
- CI provisions/awaits PostgreSQL and seeds the bookstore for both API integration and Playwright.

NEXT TARGET: POOSHAK FASHION
1. Verify main CI run 52252332873 first.
2. Inspect Pooshak's existing schema, API, frontend, tests, seed strategy, OpenAPI and README.
3. Preserve its existing visual identity and Persian RTL; do not redesign Figma.
4. Implement a database-backed fashion catalogue with product variants (such as size/color), variant-specific stock, deterministic seed and safe customer-facing catalogue/search/filter/detail APIs.
5. Inspect current requirements before adding basket/checkout. Server must own prices and variant availability; never trust submitted totals or stock.
6. Do not expose unauthenticated staff inventory/order mutation endpoints.
7. Add backend unit tests, PostgreSQL integration tests, frontend regression tests and Playwright coverage.
8. Keep Pooshak independent from Chashni, Cafe Negar, Ketabkhane and Roydadino.

GITHUB WORKFLOW
- Use focused branch and PR.
- Verify all seven CI jobs on exact latest PR head SHA.
- Fix failures at root cause and re-run.
- Merge only after all seven jobs pass on exact latest head, reviews clean, no unresolved threads/material risks, GitHub confirms mergeability/no conflicts, and PR is non-draft/non-stale.
- Verify post-merge main CI.

WORKING AGREEMENT
- Five independent JavaScript ES module applications; no TypeScript.
- No shared business UI/domain abstractions.
- Never trust frontend-submitted prices or stock claims.
- No payment gateway unless actually implemented.
- Never expose unauthenticated staff mutations.
- Update all seven docs after meaningful milestones.
- Every session must end with a complete ready-to-copy continuation prompt.
```

## Live engineering update — 2026-12-28 (Cafe Negar QR ordering merged)

- Main now points to merge commit `923428e877aeb86e6d69fe509bf71ed35d2f82d5`. PR #36 was merged by squash from exact head `7cd507b6f25a1ea3954e0a60552fb052e2eaf474`.
- PR #36 exact-head CI run [52248072683](https://github.com/amirali4602/persian-web-suite/actions/runs/52248072683) completed successfully: all seven jobs passed, including Cafe frontend tests/build, dependency audits, PostgreSQL schema application, deterministic seed, backend unit/integration tests, Prisma validation and five-app Playwright smoke tests.
- Post-merge main CI run [52248345310](https://github.com/amirali4602/persian-web-suite/actions/runs/52248345310) was queued on exact merge SHA `923428e877aeb86e6d69fe509bf71ed35d2f82d5` at this documentation update. Refresh it before reporting main green.
- Cafe Negar now has relational Cafe/CafeTable/CafeMenuItem/Modifier/CafeOrder/CafeOrderItem models; deterministic seed data for one cafe, eight tables, ten menu items and item-specific modifiers; QR menu lookup; transactional server-priced persisted orders; immutable item/configuration/price snapshots; and API-connected existing Persian RTL frontend.
- Orders start `received/unpaid`. Client totals are ignored. No payment gateway or unauthenticated staff mutation endpoint was added. Demo QR tokens must be replaced before production.
- Issue #2 remains open as a deferred Figma audit. Keep the existing five designs unchanged; no Figma work was performed.
- Next app-domain slice: Ketabkhane bookstore.

## Authoritative next-session prompt

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

USER INSTRUCTIONS
- Keep the existing five designs. Do not inspect, edit or redesign Figma.
- Preserve five independent Persian-first JavaScript ES module applications and RTL.
- Continue autonomous engineering. Never merge without all documented gates.

MANDATORY FIRST ACTIONS
1. Refresh live main SHA, open PRs, issues, branches and Actions.
2. Verify post-merge main CI run 52248345310 on exact SHA:
   923428e877aeb86e6d69fe509bf71ed35d2f82d5
3. Read all seven project docs:
   PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md,
   docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md,
   CONTRIBUTING.md.
4. Confirm PR #36 remains merged and check for any new PRs/issues.

COMPLETED CAFE NEGAR SLICE
- PR #36 merged at 923428e877aeb86e6d69fe509bf71ed35d2f82d5.
- Exact-head CI run 52248072683 passed all seven jobs on
  7cd507b6f25a1ea3954e0a60552fb052e2eaf474.
- Added relational Cafe/CafeTable/CafeMenuItem/Modifier/CafeOrder/CafeOrderItem schema.
- Added deterministic seed: Cafe Negar, tables 01–08, ten menu items and item-specific modifiers.
- Added QR-token menu lookup and transactional server-priced order creation.
- Persisted item/configuration/price snapshots. Orders start received/unpaid.
- Connected existing Persian RTL menu/customizer/cart while preserving visual identity.
- No payment gateway or unauthenticated staff mutation endpoint.
- Development QR tokens must be replaced before production.
- Post-merge main CI run 52248345310 was queued at last refresh; verify it first.

NEXT TASK: KETABKHANE BOOKSTORE
1. Inspect the current bookstore schema, API, frontend, tests, seed strategy, OpenAPI and README.
2. Preserve Ketabkhane's existing search/catalogue-first bookstore design and Persian RTL.
3. Implement a database-backed catalogue with deterministic seed data, category/author/publisher metadata, availability and stock rules appropriate to the existing model.
4. Add customer-facing catalogue search/filter/detail APIs and connect the existing frontend.
5. Define and implement a persistent basket/checkout/order workflow only after inspecting existing requirements and architecture; server-authoritative prices and stock validation are mandatory.
6. Do not expose unauthenticated staff inventory/order mutations.
7. Add backend unit tests, PostgreSQL integration tests, frontend regression tests and Playwright coverage.
8. Keep this domain independent from Cafe Negar and Chashni.

GITHUB WORKFLOW
- Use a focused branch and PR.
- Verify all seven CI jobs on the exact latest PR head SHA.
- Fix failures at root cause and re-run.
- Merge only after exact-head CI passes all seven jobs, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and PR is non-draft/non-stale.
- Verify post-merge main CI.

WORKING AGREEMENT
- JavaScript ES modules only, no TypeScript.
- No shared business UI/domain abstractions across apps.
- Never trust frontend-submitted prices or stock claims.
- No payment gateway unless actually implemented.
- Never expose unauthenticated staff mutations.
- Update all seven docs after meaningful milestones.
- Every session must end with a complete continuation prompt.
```

## Sprint 3 milestone — Cafe Negar complete

PR #36 is merged. Exact-head CI run 52248072683 passed all seven jobs. Cafe Negar QR table menu and persistent server-priced ordering are complete. Post-merge main CI run 52248345310 must be refreshed on merge SHA 923428e877aeb86e6d69fe509bf71ed35d2f82d5. Next domain: Ketabkhane.

## Live engineering update — 2026-12-28 (Cafe Negar implementation correction)

- Current base main remains `70ca8990011ee7702dc698c77f7755f9764cb2cf`; main CI run [52243837133](https://github.com/amirali4602/persian-web-suite/actions/runs/52243837133) passed 7/7 on that SHA.
- PR #36 is open on `feat/cafe-negar-qr-table-orders`. The last CI run [52246308012](https://github.com/amirali4602/persian-web-suite/actions/runs/52246308012) failed on head `a6aac2db66ab58114a0725e6f73c6a07bcf9f107`: its Cafe backend job could not find `prisma/seed.js`. The other six jobs passed, including Playwright.
- Root cause was substantive: the initial branch had a package seed command but no actual seed file, and the Cafe schema/API still needed the real persisted domain implementation. This has now been corrected in the branch: relational modifier and order-item schema; transactional QR menu/order APIs; deterministic `prisma/seed.js`; and package script alignment.
- Current Cafe model supports Cafe, CafeTable, CafeMenuItem, item-specific Modifier, CafeOrder and immutable CafeOrderItem configuration/price snapshots. API validates QR table, same-cafe available items and modifiers, quantity and modifier groups, calculates prices server-side, and persists received/unpaid orders.
- Frontend tests/build passed on the prior run; Playwright passed. The new schema, API and seed changes still require a fresh exact-head CI run including PostgreSQL integration.
- PR #36 is not merged. Do not merge until all seven jobs pass on the exact latest head, reviews/threads are clean and GitHub confirms mergeability. Existing five designs remain unchanged; no Figma work.

## Active validation gate

Cafe Negar API/schema/seed fixes are committed to the feature branch. Last CI failed because the seed file was absent; the seed file and persisted API/schema are now present. Fresh exact-head CI is required. Do not mark the slice complete or merge until all seven jobs pass.

## Live engineering update — 2026-12-28 (Cafe Negar QR/table ordering)

- Baseline main SHA: `70ca8990011ee7702dc698c77f7755f9764cb2cf`; post-merge main CI run [52243837133](https://github.com/amirali4602/persian-web-suite/actions/runs/52243837133) passed all seven jobs on that exact SHA.
- No open PRs at baseline refresh. Issue #2 remains open as a deferred Figma audit; keep the existing designs unchanged.
- Branch `feat/cafe-negar-qr-table-orders` adds Cafe Negar schema relations, deterministic seed data, QR-token menu lookup, server-priced transactional table orders, order-item/configuration snapshots and frontend API integration.
- Orders start received/unpaid. Client totals are ignored. No payment gateway or unauthenticated staff mutation API.
- Backend unit/PostgreSQL integration tests, frontend regression tests, OpenAPI and README are updated. CI seeds the cafe before running the PostgreSQL integration test.
- PR #36 is the intended pull request. Refresh exact latest head and all seven Actions jobs before any merge decision; work is not merged yet.

## Active slice — Cafe Negar QR ordering

Implementation is on `feat/cafe-negar-qr-table-orders`. Validation remains pending until GitHub Actions completes all seven jobs on the exact latest PR head. No merge is authorized before clean reviews, no unresolved threads/material risks and GitHub-confirmed mergeability. The next domain after Cafe Negar is Ketabkhane.

## Live engineering update — 2026-12-28 (post-PR #34)

- User instruction: keep the current five designs. Do not inspect, edit or redesign Figma during this development phase.
- Main SHA: `3f6abdaf5c21751b8193f8b2c97ebdc8c70ed36f`; PR #34 is merged.
- PR #32 reservation capacity/overlap protection merged at `0ea9962f91891672f0606683817ff15261c5a622`; exact-head CI [52165778514](https://github.com/amirali4602/persian-web-suite/actions/runs/52165778514) passed 7/7.
- PR #33 persisted Chashni checkout merged at `4f2b73943adef4e8587e652aaae8fb11001839e4`; exact-head CI [52242354403](https://github.com/amirali4602/persian-web-suite/actions/runs/52242354403) passed 7/7 and post-merge main CI [52242631159](https://github.com/amirali4602/persian-web-suite/actions/runs/52242631159) passed.
- PR #34 private order tracking merged at `3f6abdaf5c21751b8193f8b2c97ebdc8c70ed36f`; exact-head CI [52243183003](https://github.com/amirali4602/persian-web-suite/actions/runs/52243183003) passed 7/7 on `241379150d3af0991ba800ca5f82dfd85e93683c`.
- Post-merge main CI run [52243434254](https://github.com/amirali4602/persian-web-suite/actions/runs/52243434254) was queued at the last poll; refresh it before reporting main green.
- Chashni now supports catalogue/menu reads, persisted reservations with branch capacity/overlap protection, server-priced pickup checkout, stored order/item snapshots, and private order tracking. Tracking uses a random 256-bit bearer token, stores only SHA-256 hash, and sends the token in an Authorization header rather than URL. Tracking returns limited status/item data without customer contact details.
- No payment gateway or authenticated staff order-management workflow exists. Staff status mutation is deliberately not exposed without authentication.
- Issue #2 remains open as a deferred Figma evidence/audit item. It does not block engineering; existing designs remain the approved direction.

## Live engineering update — 2026-12-28 (latest)

- User instruction: keep the current five designs. Do not inspect, edit or redesign Figma during this development phase.
- Main SHA: `4f2b73943adef4e8587e652aaae8fb11001839e4`.
- PR #32 reservation capacity/overlap protection merged at `0ea9962f91891672f0606683817ff15261c5a622`; exact-head CI [52165778514](https://github.com/amirali4602/persian-web-suite/actions/runs/52165778514) passed 7/7. PR #33 persisted checkout merged at `4f2b73943adef4e8587e652aaae8fb11001839e4`; exact-head CI [52242354403](https://github.com/amirali4602/persian-web-suite/actions/runs/52242354403) passed 7/7 and post-merge main CI [52242631159](https://github.com/amirali4602/persian-web-suite/actions/runs/52242631159) passed.
- PR #34 [Private customer order tracking](https://github.com/amirali4602/persian-web-suite/pull/34) is open on `feat/chashni-secure-order-tracking`. Code head before this docs sync: `ae898146e9ae963e2a0f26acab6e671144e85d22`; refresh the current head and exact-head CI after this docs commit.
- PR #34 generates a cryptographically random 256-bit bearer token per order and stores only its SHA-256 hash with a unique database constraint. The raw token is returned once and displayed in the customer confirmation.
- Customer tracking uses `GET /api/v1/orders/track` with `Authorization: Bearer <token>`; token is kept out of the URL/browser history. Response includes a limited order status/item summary and excludes customer phone/address and stored hash.
- No unauthenticated staff status-update endpoint is exposed. Restaurant-side order management remains deferred until an authenticated staff workflow is designed.
- Issue #2 remains open as a deferred Figma evidence/audit item. It does not block engineering; existing designs remain the approved direction.

## Live engineering update — 2026-12-28 (latest)

- User instruction: keep the current five designs. Do not inspect, edit or redesign Figma during this development phase.
- Main SHA: `4f2b73943adef4e8587e652aaae8fb11001839e4`.
- PR #32 reservation capacity/overlap protection merged at `0ea9962f91891672f0606683817ff15261c5a622`; exact-head CI [52242354403](https://github.com/amirali4602/persian-web-suite/actions/runs/52242354403) passed all seven jobs on `7d472ff6ef68efda1a95cd2f7cda3093e669f909`. Post-merge main CI run [52242631159](https://github.com/amirali4602/persian-web-suite/actions/runs/52242631159) passed on main SHA `4f2b73943adef4e8587e652aaae8fb11001839e4`.
- PR #33 [Chashni persisted customer checkout](https://github.com/amirali4602/persian-web-suite/pull/33) merged at `4f2b73943adef4e8587e652aaae8fb11001839e4`. It adds branch-linked orders and order-item snapshots, server-authoritative pricing, single-restaurant pickup checkout and received/unpaid order confirmation. No payment gateway is implemented.
- PR #34 [Private customer order tracking](https://github.com/amirali4602/persian-web-suite/pull/34) is open on `feat/chashni-secure-order-tracking`. Code head before this docs sync: `04be8c13b666e7061ac80f44931edd9eb226be09`; refresh the current head and exact-head CI after this docs commit.
- PR #34 generates a cryptographically random 256-bit bearer token, stores only its SHA-256 hash with a unique constraint, and returns the raw token once. `GET /api/v1/orders/track/{trackingToken}` returns a limited status/item summary without customer contact details or stored hash. The customer confirmation displays the token and can refresh status.
- No unauthenticated staff status-update endpoint is exposed. Restaurant-side order management remains deferred until a secure authenticated staff workflow is designed.
- Issue #2 remains open as a deferred Figma evidence/audit item. It does not block engineering; existing designs remain the approved direction.

## Live engineering update — 2026-12-28

- User instruction: keep the current five designs. Do not inspect, edit, or redesign Figma during this development phase.
- Main SHA: `0ea9962f91891672f0606683817ff15261c5a622`, merged PR #32. Post-merge main CI run [52242012147](https://github.com/amirali4602/persian-web-suite/actions/runs/52242012147) was in progress at the last poll; refresh it before reporting main green.
- PR #32 [Chashni reservation capacity and overlap protection](https://github.com/amirali4602/persian-web-suite/pull/32) is merged at `0ea9962f91891672f0606683817ff15261c5a622`. Exact-head run [52165778514](https://github.com/amirali4602/persian-web-suite/actions/runs/52165778514) passed all seven jobs on `02bd96fcaf7d25c62fc17fcfc7cb2fd677b45a64`.
- PR #33 [Chashni persisted customer checkout](https://github.com/amirali4602/persian-web-suite/pull/33) is open on `feat/chashni-persisted-checkout`. Code head before this docs sync: `b2edd5dfd750c2b6b3e2a3049fa8bdd65c2f4bb0`; refresh the current head and exact-head CI after this docs commit.
- PR #33 adds a branch-linked `DiningOrder` and `OrderItem` model, customer name/phone, pickup/delivery mode, order/payment status, subtotal/total and immutable item name/price snapshots.
- `POST /api/v1/orders` validates checkout data, confirms the branch, loads only currently available menu items belonging to that branch's restaurant, calculates prices server-side and persists the order and line items transactionally. Stale/unavailable/foreign-restaurant menu items return HTTP 409.
- The customer cart now enforces one restaurant per order and submits pickup checkout. Orders are `received` and `unpaid`; no online payment integration is present. The customer sees a server-backed order confirmation.
- Tests include order validation, server-side price calculation, unavailable-item conflict behavior, PostgreSQL persistence/snapshot integration and frontend checkout/error flows.
- Issue #2 remains open as a deferred Figma evidence/audit item. It does not block engineering and existing designs remain the approved direction.

## Latest implementation update — 2026-12-27

- User instruction: continue with the existing five designs. Do not inspect, edit, or redesign Figma during this development phase.
- PR #31 merged at `45415125b25674f215f5b72ce4edd845c0bd63b8`; it corrected the project handoff to make Figma non-blocking and Sprint 3 the active development phase.
- PR #32 is open: [Chashni reservation capacity and overlap protection](https://github.com/amirali4602/persian-web-suite/pull/32), branch `feat/chashni-reservation-capacity-current-main`. Code head before this documentation sync: `1b05616a1ec43918fcb6a7c04a36bd52553b7863`. Refresh the exact current head and its Actions before making any merge decision.
- PR #31 merge commit is current main base: `45415125b25674f215f5b72ce4edd845c0bd63b8`. Post-merge main CI run [52165432539](https://github.com/amirali4602/persian-web-suite/actions/runs/52165432539) was still in progress at the last poll; refresh it.
- PR #32 changes Chashni branch policy: default reservation capacity 40 seats, default reservation duration 90 minutes; overlapping active bookings count their party sizes; status `cancelled` does not consume capacity.
- Reservation creation uses a PostgreSQL `SELECT ... FOR UPDATE` lock on the branch row inside a Prisma transaction, then checks the aggregate occupancy and creates the booking. Over-capacity requests return HTTP 409 `RESERVATION_CAPACITY_EXCEEDED`.
- Tests added/updated: API unit conflict test, real PostgreSQL overlap/boundary/cancellation/concurrency integration test, and Persian RTL frontend conflict-state test. CI is the validation authority; do not claim these passed until the exact latest PR head's seven jobs pass.

## Latest user instruction and live continuation — 2026-12-27

**The user has explicitly approved continuing with the existing designs. Do not inspect, edit, redesign, or retry Figma in the current development phase.** Keep all five current Figma designs as-is. Figma is not a blocker to engineering progress. Preserve the existing five distinct app identities and Persian RTL implementation. Revisit design only if the user explicitly asks or during later implementation QA.

### Verified repository state
- Main SHA: `52476cd4e0c316ea871ed23a051893b89b03b4be`.
- Main CI run [52158106207](https://github.com/amirali4602/persian-web-suite/actions/runs/52158106207) completed successfully: 7/7 jobs on that exact SHA.
- PR #31 is the documentation-state PR on `docs/live-state-figma-rate-limit-followup`. Its previous exact head `453c21d2f567447843b85680bc209d53db99babd` passed all 7 jobs in [run 52158497897](https://github.com/amirali4602/persian-web-suite/actions/runs/52158497897), but the branch is being updated to correct stale Figma-priority instructions. Recheck the new exact head and CI before merge.
- PR #31 is open, non-draft, GitHub mergeable=true; no review submissions or review threads were present at the previous check.
- Issue #2 remains open. Do not treat Figma rate limits as a reason to stop backend/frontend engineering.

### Current product and sprint state
- Sprint 1 engineering foundation is complete.
- Sprint 2 customer-facing prototypes for all five independent apps are complete.
- Sprint 3 domain workflows and persistence are in progress.
- Chashni has seeded restaurant/menu catalogue APIs and a persisted reservation endpoint integrated into its frontend.
- Chashni basket/orders remain in-memory. Reservation capacity and overlapping-time conflict protection are not implemented.
- Cafe Negar, Ketabkhane, Pooshak and Roydadino remain frontend prototypes pending their independent backend/domain slices.

### Next engineering task — Chashni reservation capacity and overlap protection
Inspect the current schema, server, test doubles, migration strategy and CI workflow before implementation. Current `Branch` has no reservation-capacity or booking-duration fields. Current reservation POST validates guest name, future start time and party size 1–20, then creates unconditionally. The PostgreSQL integration test currently verifies only one successful reservation.

Implement a clear, documented branch-level capacity policy and reservation duration; enforce overlapping reservation occupancy safely under concurrent requests (transaction/locking or an equivalently safe PostgreSQL approach). Define which reservation statuses consume capacity. Return a stable conflict response (HTTP 409) when a request would exceed capacity. Add database migration/schema updates and meaningful tests for capacity reached, partial overlap, non-overlapping boundaries, cancelled/non-capacity-consuming reservations, and concurrent booking attempts. Keep API behavior and customer UI error states aligned. Do not assume a local database is available; use exact-head GitHub Actions for validation.

### Working agreement
- JavaScript ES modules only; five independent app domains, schemas, APIs, UIs and tests.
- Use focused branches and PRs. Verify every required GitHub Actions job against the exact latest PR head SHA.
- Automatic merge is authorized only when exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is non-draft and not stale.
- Update `PROJECT_STATE.md`, `docs/PROJECT_CONTEXT.md`, `docs/CHATGPT_HANDOFF.md`, `docs/SPRINT_STATUS.md`, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md` and `CONTRIBUTING.md` after meaningful milestones.
- Never claim unverified Figma changes or visual acceptance. User has approved continuing with existing designs; do not make design changes.
- Every development session must end with a complete ready-to-copy continuation prompt.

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

# Sprint Status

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


| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering complete; Figma redesign/verification resumed by user, currently blocked by Figma rate limits | Five independent app foundations are merged. User instructed to use existing designs and make no Figma changes for now. Issue #2 remains open. |
| 2 — Customer MVP | Completed | All five frontend prototypes are merged. Chashni, Cafe Negar, Ketabkhane, Pooshak and Roydadino each have app-specific Persian RTL customer journeys and interaction tests. |
| 3 — Domain workflows | In progress | Chashni catalogue/menu and reservation flow are seeded, persisted and frontend-integrated (PR #27). Next: reservation capacity/overlap checks, then persisted orders; then independent backend slices for the other four apps. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | Responsive RTL, accessibility, security, integration/E2E and implementation review. User performs final visual acceptance. |
| 7 — Delivery | Not started | Deployment, demos, releases and portfolio presentation. |

## Verified GitHub snapshot — 2026-12-27

- Main: `9520197d74f51f6107a04f0a356cffd8be05c4b4`.
- PR #27 exact head `0d8d8d956f8ebfcec8b75a815bc6e2a9b26494d6`; exact-head CI run 52131471209 passed 7/7; merge commit `9520197d74f51f6107a04f0a356cffd8be05c4b4`.
- Post-merge main CI run 52131754459 passed 7/7 on exact main SHA `9520197d74f51f6107a04f0a356cffd8be05c4b4`.
- No open PRs at latest refresh. Issue #2 open; issue #1 closed. Refresh before next work.

## Sprint 3 — Chashni integration evidence

PR #24 added:
- Restaurant-to-menu-item relation.
- `GET /api/v1/restaurants` for catalogue and branches.
- `GET /api/v1/restaurants/:slug` for restaurant details, branches and available menu items.
- `POST /api/v1/branches/:branchId/reservations` with guest name, future date-time and party size (1–20) validation.
- Real PostgreSQL integration test for catalogue and reservation persistence.

PR #27 added:
- Repeatable seed script `apps/restaurant/backend/prisma/seed.js` with four restaurants, one branch per restaurant and their menus.
- `npm run db:seed`.
- Frontend catalogue and menu now load from Chashni API endpoints.
- Reservation form posts to the selected branch's API and shows server-created reservation ID and pending status.
- Loading, retryable API error, empty menu, reservation error/submitting and success states.
- Six frontend tests, 13 backend tests (including PostgreSQL seed idempotency), and six Playwright tests (including the Chashni API customer journey).

All seven CI jobs passed on the exact PR #27 head and exact post-merge main SHA.

## Remaining work

- Chashni basket is still in-memory; order creation/checkout is not persisted.
- Reservation capacity and overlapping reservation conflict checks are not implemented.
- Authentication, payment and notifications remain future work.
- Cafe Negar, Ketabkhane, Pooshak and Roydadino remain frontend-only prototypes.
- Next recommended task: implement branch capacity and overlapping-slot reservation conflict checks with PostgreSQL integration tests. Then persist Chashni orders and proceed to independent backend slices for the other apps.

## Figma — inspection resumed; metadata verified, canvas inspection blocked

The user explicitly resumed Sprint 1 Figma inspection and redesign. Five separate intended Figma Design file identities and canonical URLs are metadata-verified; see each app's `design/figma/README.md`. Metadata reports owner role, `editorType=figma` and `link_access=view`.

Composio file-tree calls returned HTTP 429 for all five files. Native Figma MCP session creation succeeded, but metadata access hit the Starter-plan tool-call limit. No screenshots were visually inspected and no canvas edits were completed. Actual page/layer coverage, editable structure, responsive states and visual quality remain unverified. Do not claim completion; stop retries while rate-limited.

Design directions: Chashni photography-led restaurant editorial; Pooshak bold fashion campaign/asymmetric grids; Ketabkhane search/catalogue-first bookstore; Cafe Negar minimal warm menu-focused café; Roydadino dynamic event discovery/date navigation/varied cards. Preserve Persian RTL, app identity and editable layers. Keep Issue #2 open until all gates pass and user completes final visual acceptance.

## Merge policy

The user authorizes automatic merging only when the latest exact PR head has passing CI, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge failing, stale, conflicted, draft or unverified work.


## Live engineering update — 2026-12-28 (Cafe Negar idempotent checkout slice)

### Cross-app audit findings

- Audited all five public POST surfaces: Chashni reservations and orders, Cafe Negar table orders, Ketabkhane checkout, Pooshak checkout and Roydadino ticket bookings.
- Before this slice, none accepted or persisted idempotency keys. Frontends prevent ordinary repeat clicks while a request is pending, but recoverable/ambiguous network errors leave the cart available for another POST. If the first request committed and its response was lost, retrying could create a second order or booking.
- Each API already persists its write in an app-specific PostgreSQL transaction; transaction boundaries alone do not deduplicate separate requests.
- All five API servers currently configure CORS with `origin: process.env.CORS_ORIGIN?.split(",") ?? true`. The default reflects requesting origins. This is a separate browser policy review, not authentication: non-browser clients are not constrained by CORS. Do not treat CORS as protection for public writes.

### First bounded implementation: Cafe Negar

- `POST /api/v1/orders` now requires a client-generated `Idempotency-Key` header (16–128 permitted characters).
- The server hashes the key and canonical submitted payload with SHA-256. Only the two hashes are stored on `CafeOrder`; the raw key, QR table token and request payload are not persisted in an idempotency record.
- PostgreSQL unique constraint on the key hash arbitrates concurrent requests. Same key + same payload returns the original order (201 initially, 200 on replay); same key + different payload returns 409 `IDEMPOTENCY_KEY_REUSED`.
- Key hashes are retained for the lifetime of the order; there is no independent expiry/cleanup process. Deleting the order also deletes its idempotency record. The two schema fields are nullable for compatibility with any pre-existing orders, while new API writes always populate them.
- Cafe Negar frontend generates a key for a checkout attempt and reuses it after an ambiguous failure. Editing the cart resets the key; cart quantity controls are disabled while a request is in flight.
- OpenAPI and Cafe Negar README document the contract. No visual design changes.

### Verification added

- Backend route tests cover missing keys, replay and same-key/different-payload conflict.
- PostgreSQL integration test covers sequential replay and simultaneous duplicate submissions, asserting exactly one persisted order for a shared key.
- Frontend regression test simulates a network failure followed by a retry and asserts that both requests reuse the same key.
- Exact-head GitHub Actions validation is required before merge; no local test result is claimed.

### Remaining scope

- Idempotency has only been implemented for Cafe Negar. Chashni reservations/orders, Ketabkhane, Pooshak and Roydadino remain exposed to duplicate-write retries and need app-specific follow-up slices.
- CORS defaults are recorded for a separate review. CORS is not authentication.
- Issue #2 remains open/deferred. Preserve all five designs and do not use Figma.

## Authoritative next-session prompt

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

USER RULES
- Preserve all five existing visual designs. Do not use or modify Figma unless explicitly asked.
- Five independent Persian-first JavaScript ES module applications.
- No TypeScript or shared business-domain abstractions.
- Continue autonomous implementation.
- Automatic merging is authorized only when all documented gates pass.
- Verify CI against the exact latest commit SHA.
- End every session with a complete continuation prompt.

MANDATORY FIRST ACTIONS
1. Refresh live main SHA, open PRs, issues, branches and Actions.
2. Inspect branch feat/cafe-order-idempotency and its open PR/CI state.
3. Read all seven project documents:
   PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md,
   docs/SPRINT_STATUS.md, docs/ROADMAP.md, docs/ARCHITECTURE.md,
   CONTRIBUTING.md.
4. Confirm Issue #2 remains open/deferred and do not use Figma.

LATEST VERIFIED BASELINE
- Main before this slice: 95a0dcc1ea96afc1542d9cc9d942ad82e8cbe85e.
- Main CI run 52260456255 passed 7/7 on that exact SHA.
- No open PRs at the start of this work; Issue #2 was the only open issue.
- PR #42 Roydadino, #43 docs, #44 rate limiting and #45 documentation/handoff are merged.
- Five designs remain unchanged.

IDEMPOTENCY AUDIT
- Audited Chashni reservation/order POSTs, Cafe Negar order POST,
  Ketabkhane order POST, Pooshak order POST and Roydadino booking POST.
- None had idempotency support before this slice. All public writes can
  duplicate after an ambiguous network failure even though the UI has a
  pending-submit state.
- All five APIs use permissive reflected-origin CORS by default:
  CORS_ORIGIN?.split(",") ?? true. CORS is not authentication and is
  a separate review; do not claim it protects non-browser clients.

CAFE NEGAR IMPLEMENTATION ON feat/cafe-order-idempotency
- Requires Idempotency-Key header on POST /api/v1/orders.
- SHA-256 hashes the random key and normalized request payload; stores only
  the hashes on CafeOrder, not the raw key, QR token or request payload.
- Same key + same payload replays the original order (HTTP 200).
- Same key + different payload returns HTTP 409 IDEMPOTENCY_KEY_REUSED.
- Unique PostgreSQL constraint resolves concurrent duplicates; only one
  order should be persisted for concurrent requests sharing the same key.
- Key hash retained for order lifetime; no TTL job. Deleting the order
  deletes its key record. Fields are nullable for existing-row compatibility.
- Frontend reuses key after ambiguous network errors, resets it if cart
  changes and locks cart quantity controls while submitting.
- OpenAPI and app README updated.
- Tests added for route replay/mismatch, real PostgreSQL sequential and
  concurrent retries, and frontend retry-key reuse.
- Do not claim tests pass until GitHub Actions passes on exact PR head.

NEXT ACTIONS
1. Verify all seven CI jobs on the exact latest PR head SHA.
2. Inspect test results and changed files; fix any issues on the same branch
   and re-verify the new exact head.
3. Check reviews, review threads, mergeability, conflicts, draft state and
   whether the PR is behind main.
4. Merge only if all documented gates pass; then verify post-merge main CI
   on the exact merge SHA.
5. Continue app-specific idempotency audits/implementation for Chashni,
   Ketabkhane, Pooshak and Roydadino, one bounded slice at a time.
6. Review CORS defaults separately; do not confuse CORS with authentication.
7. Update all seven project documents after meaningful milestones.

MERGE GATES
- Exact latest PR head CI passes 7/7.
- No unresolved reviews, threads or material risks.
- GitHub confirms mergeability and no conflicts.
- PR is non-draft and not behind main.
- Verify post-merge main CI against exact merge SHA.

WORKING AGREEMENT
- Preserve all five designs; no Figma unless explicitly requested.
- No TypeScript.
- No unauthenticated staff mutations.
- No invented payment or shipping integrations.
- Keep five app domains independent.
- Always provide a complete ready-to-copy next-session prompt.
```
