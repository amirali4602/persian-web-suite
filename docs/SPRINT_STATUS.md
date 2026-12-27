# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering complete; Figma deferred | Five independent app foundations are merged. User instructed to use existing designs and make no Figma changes for now. Issue #2 remains open. |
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

## Figma — do not change for now

The user explicitly instructed to use the current designs and make no Figma changes. Do not inspect, redesign, edit or call Figma tools until the user asks. Keep issue #2 open; deferral is not acceptance. Known user-provided keys remain recorded in `docs/PROJECT_CONTEXT.md`; do not touch the duplicate Chashni key.

## Merge policy

The user authorizes automatic merging only when the latest exact PR head has passing CI, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge failing, stale, conflicted, draft or unverified work.
