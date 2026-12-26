# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering foundation complete; Figma acceptance blocked; readiness failure coverage PR pending | All five app foundations, PostgreSQL readiness, Docker Compose, orchestration, tests, Playwright smoke tests and dependency audits are merged and CI-validated. PR #11 adds tests for the PostgreSQL failure branch. Five canonical Figma files and actual contents remain unverified. Issue #2 remains open. |
| 2 — Customer MVP | Not started | Distinct customer journeys. |
| 3 — Domain workflows | Not started | App-specific business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma implementation review. |
| 7 — Delivery | Not started | Deployment, demos and portfolio presentation. |

## Verified GitHub snapshot (2026-12-27; refresh before use)
- Main: `33a28d2e58def9ebaf98213e81aad03b01d654c0`.
- PR #8 merged: `3ac82cec0bc285d6d5ca899e9c281dab97099e7f`; branch `docs/sprint-01-handoff-refresh-v2`; head `6edb3cf1049d2ad92324def6a2cc888e7771b201`.
- PR #9 merged: `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d); branch `feat/sprint-01-postgres-readiness-and-local-orchestration`; head `8bc55af8a5c73d40c4c9b363c2be65d81168dd63`; exact-head CI `52022138141` passed 7/7.
- PR #10 merged: current main `33a28d2e58def9ebaf98213e81aad03b01d654c0); branch `docs/sprint-01-live-state-and-figma-verification-blocker`; head `3547f8a36a5f62cd5a39a44f1d6641d02b455ebc`; exact-head CI `52023716322` passed 7/7.
- Main post-merge CI `52023956685` passed on exact main SHA.
- PR #11 open: `https://github.com/amirali4602/persian-web-suite/pull/11`; branch `test/sprint-01-readiness-failure-coverage`; code-only head `231cd4b34886344483047bba7708fcf8877f5e86`; observed later head `c2fb812f87b69621b841068ed71d6918746f0d15`; run `52026263594` was pending on that later head. Docs commits after that may have advanced it.
- PR #11 was mergeable, non-draft, with zero reviews/threads at last check. Recheck exact latest head, checks, reviews, threads and mergeability before merge.
- Issue #1 closed; issue #2 open; one open PR (#11).

## Sprint 1 implementation evidence
- Five separate React/Vite frontends, Express APIs, Prisma schemas, OpenAPI descriptions and environment examples.
- PostgreSQL 16 Compose with five isolated schemas.
- Liveness `/api/health`; readiness uses real Prisma `SELECT 1` at `/api/health/ready`, 503 on failure.
- Root `npm run dev` starts all ten frontend/API services.
- Per-app Vitest/RTL tests, API tests, real PostgreSQL integration tests and Playwright smoke tests.
- CI per app runs frontend tests/build, frontend audit, Postgres startup/schema initialization, backend tests including real DB readiness, backend audit and Prisma validation. Browser job installs dependencies and Chromium, runs five-app smoke tests and root tooling audit.
- PR #9 exact-head CI run `52022138141` and PR #10 exact-head run `52023716322` passed all seven jobs. Main post-merge run `52023956685` passed.
- Audit commands use `npm audit --audit-level=high`; passed in recorded runs, but detailed advisory reports/counts are not retained in the workflow output reviewed here.
- Frontend coverage is shallow (three shell assertions per app). Playwright checks lang/dir, visible main/h1 and API liveness, not full product journeys/mobile/accessibility.
- No local Docker/runtime test was performed in this session.

## PR #11 — readiness failure-path tests
Five new backend tests inject a Prisma client whose query rejects, then verify liveness remains HTTP 200 and readiness returns HTTP 503 with `not_ready` and `disconnected`. Tests do not require a live database. PR #11 also records app-specific Figma verification blockers in the five Figma READMEs. Latest exact-head CI was pending at the last snapshot; recheck before merge.

## Figma verification — hard blocker
Figma identity/team verified (Full seat, admin role, Starter plan). Connected workspace search only searches Weave workflows; no Design-file search/list is exposed. File-level tools require a known key. No canonical URLs, keys, project/folder URL, creation receipts or page inventories were available; no duplicate files were created. All five Figma handoffs document that page/layer coverage is unverified and request the actual file URL or project/folder URL. Do not claim completion or close issue #2 until all five editable files and their actual content are inspected.

## Remaining Sprint 1 acceptance
1. Recheck and validate PR #11 exact head/CI, then merge only if all automatic-merge gates pass.
2. Obtain five canonical Figma URLs or a Figma project/folder URL.
3. Inspect actual pages/layers for each app; record canonical URLs/keys, present/missing IA, journeys, desktop/mobile, design systems, RTL, responsive and accessibility states.
4. Update app READMEs with verified links.
5. Close issue #2 only after all hard acceptance criteria pass.
6. Defer visual/manual acceptance to late QA/polish; user reviews all five apps together.
