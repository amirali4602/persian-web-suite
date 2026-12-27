# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering complete; Figma acceptance blocked | All five app foundations, PostgreSQL readiness and failure coverage, Docker Compose, orchestration, tests, Playwright smoke tests and dependency audits are merged and CI-validated. Five existing Figma files still require metadata inspection, distinct redesign and verified documentation. Issue #2 remains open. |
| 2 — Customer MVP | Not started | Distinct customer journeys. |
| 3 — Domain workflows | Not started | App-specific business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma implementation review. |
| 7 — Delivery | Not started | Deployment, demos and portfolio presentation. |

## Verified GitHub snapshot — 2026-12-27 (refreshed after PR #13)

- Main: `c57741f24a505a6034d354c35e643dfa4d2cc1a1` (PR #13 squash merge).
- PR #13 merged from exact head `f7bc3221256a37faf328dc1ed814170d79afa014`; exact-head CI [52031181546](https://github.com/amirali4602/persian-web-suite/actions/runs/52031181546) passed all seven jobs.
- Previous main CI [52031018557](https://github.com/amirali4602/persian-web-suite/actions/runs/52031018557) passed all seven jobs on previous main SHA `4c465ba3cdf7566540eaf61d96091631e93f7afb`.
- New post-merge main CI is queued on exact merge SHA `c57741f24a505a6034d354c35e643dfa4d2cc1a1`; refresh before marking it validated.
- No open PRs; issue #1 closed; issue #2 open.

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

## Figma — outstanding hard acceptance gate

User-provided known keys:
- Chashni: `p1okJQINw7XaEWQQyMy4TV`
- Cafe Negar: `jXA9ic3ahFlTrqxMU761C0`
- Ketabkhane: `fa3m5wQe1LXHtM4I5NyiPy`
- Pooshak: `gKseHyMiRuhn5mdkP9dwgd`
- Roydadino: `ljgFHtRhlMkL9juzUbJXuU`

The metadata retry on 2026-12-27 was blocked by the Figma MCP Starter-plan tool-call limit. No file metadata, page inventory, screenshot or edit was returned. Keys are recorded as user-provided; canonical links and file contents remain unverified. Do not touch older duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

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
7. Start Sprint 2 customer journeys only after Sprint 1 acceptance.
