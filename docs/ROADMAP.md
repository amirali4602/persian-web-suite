# Roadmap

## Products
- **چاشنی / restaurant:** discovery, menus, reservations, orders, kitchen operations. Premium, dark and food-led.
- **کافه‌نگار / cafe:** QR menus, table ordering, drink modifiers, barista queue, loyalty. Warm, minimal and editorial.
- **کتاب‌خانه / bookstore:** catalog, discovery, author/publisher profiles, cart, reading lists, reviews, inventory. Literary/editorial.
- **پوشاک / fashion:** collections, galleries, size/color variants, cart, campaigns, inventory. Fashion-editorial.
- **رویدادینو / events:** event discovery, ticketing, seat selection, QR tickets, organizer tools, check-in. Vibrant and event-led.

## Sprints
0. Foundation: repository standards, architecture, CI, docs, tracking, design workflow.
1. Five independent app foundations: React/Vite, Express, Prisma/PostgreSQL, tests, app-specific design systems, and five individual editable Figma files.
2. Customer-facing MVP journeys for each product — complete as frontend prototypes in PRs #15, #17, #19, #21 and #22. All five now have independent Persian RTL discovery, detail and in-memory basket/reservation/ticket interactions with app-specific tests. No production persistence or real transactions are claimed.
3. Domain workflows and persistence: app-specific ordering, reservations, inventory, table/barista queue, book fulfilment, fashion stock/orders, event capacity and ticket booking.
4. App-specific administration and operations dashboards.
5. Advanced features: simulated payments, notifications, analytics and loyalty where appropriate.
6. QA: responsive RTL, accessibility, security, integration and Playwright E2E; review against Figma.
7. Delivery: documentation, demo data, deployment guides, releases and portfolio presentation.

## Definition of done
Automated checks pass on the exact PR head SHA; UI is Persian-first, RTL-correct, responsive and accessible; documentation and acceptance evidence are current. Visual/manual acceptance is reserved for the late QA/polish sprint, when the user reviews all five applications together. Sprint 1 Figma acceptance remains open until five distinct editable files are verified and their actual contents are inspected. Per the user's explicit instruction, this does not block Sprint 2 implementation: continue using the existing designs and defer major redesign/refinement to a later phase. PR #18 stabilizes root multi-app API startup using non-watch backend start scripts. All five customer journeys are frontend-only prototypes; persistence and domain workflows remain in Sprint 3. Sprint 3 is underway: PR #24 added persisted Chashni restaurant/branch/menu catalogue and validated reservation creation with real PostgreSQL integration tests. Next add deterministic seed data and connect the Chashni frontend catalogue/menu and reservation form to these endpoints; then continue app-specific backend slices. Preserve independent app domains. Keep issue #2 open until its Figma gates pass.

## Merge policy
The user authorizes automatic PR merging only when the latest exact PR head has passing CI, review is clean, no unresolved review threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge a failing, stale, conflicted, draft or unverified PR.
