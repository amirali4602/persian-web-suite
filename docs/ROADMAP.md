# Roadmap

## Products
- **چاشنی / restaurant:** discovery, menus, reservations, orders, kitchen operations. Premium, dark and food-led.
- **کافه‌نگار / cafe:** QR menus, table ordering, drink modifiers, barista queue, loyalty. Warm, minimal and editorial.
- **کتاب‌خانه / bookstore:** catalog, discovery, author/publisher profiles, cart, reading lists, reviews, inventory. Literary/editorial.
- **پوشاک / fashion:** collections, galleries, size/color variants, cart, campaigns, inventory. Fashion-editorial.
- **رویدادینو / events:** event discovery, ticketing, seat selection, QR tickets, organizer tools, check-in. Vibrant and event-led.

## Sprints
0. Foundation — completed.
1. Five independent app foundations — engineering complete. Figma acceptance is deferred by the user's explicit instruction to keep using existing designs and make no Figma changes for now; issue #2 remains open.
2. Customer-facing MVP journeys — complete as frontend prototypes in PRs #15, #17, #19, #21 and #22. All five apps have independent Persian RTL discovery, detail and in-memory basket/reservation/ticket interactions.
3. Domain workflows and persistence — in progress:
   - Chashni PR #24: persisted restaurant catalogue/detail and reservation APIs with real PostgreSQL integration tests.
   - Chashni PR #27: repeatable four-restaurant seed data; frontend catalogue/menu reads from API; reservation form posts to selected branch and displays server confirmation; frontend/API tests and Playwright customer-flow test.
   - Next: branch reservation capacity and overlapping-slot conflict checks with PostgreSQL integration tests; then persisted order creation. Continue with independent API/domain slices for Cafe Negar, Ketabkhane, Pooshak and Roydadino.
4. App-specific administration and operations dashboards.
5. Advanced capabilities: payments, notifications, analytics and loyalty where appropriate.
6. QA: responsive RTL, accessibility, security, integration and Playwright E2E. User performs final visual/manual acceptance of all five apps.
7. Delivery: documentation, demo data, deployment guides, releases and portfolio presentation.

## Current verification

- PR #27 exact head `0d8d8d956f8ebfcec8b75a815bc6e2a9b26494d6`; run 52131471209 passed all 7 jobs.
- Merge/main SHA `9520197d74f51f6107a04f0a356cffd8be05c4b4`; post-merge main run 52131754459 passed all 7 jobs on that exact SHA.
- Refresh live GitHub state and exact-head checks before further work.

## Definition of done

Automated checks pass on the exact PR head SHA; UI is Persian-first, RTL-correct, responsive and accessible; documentation and acceptance evidence are current. Do not claim real transactions where state remains in-memory. Keep each app's domain independent.

## Figma policy

Do not inspect, redesign, edit or call Figma tools until the user explicitly asks to resume. Continue using existing designs. Issue #2 remains open until Figma hard acceptance criteria are later addressed and pass.

## Merge policy

The user authorizes automatic PR merging only when the latest exact PR head has passing CI, reviews are clean, no unresolved review threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge a failing, stale, conflicted, draft or unverified PR.
