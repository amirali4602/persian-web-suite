# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed | Repository standards, architecture, contribution workflow, documentation and CI established. Issue #1 is closed. |
| 1 — App foundations + Figma | Engineering foundation complete; Figma acceptance blocked | All five app foundations, PostgreSQL readiness, Docker Compose, orchestration, tests, Playwright smoke tests and dependency audit checks are merged and CI-validated. Five canonical Figma files and their contents remain unverified. Issue #2 remains open. |
| 2 — Customer MVP | Not started | Distinct customer journeys. |
| 3 — Domain workflows | Not started | App-specific business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma implementation review. |
| 7 — Delivery | Not started | Deployment, demos and portfolio presentation. |

## Verified merge and CI evidence (2026-12-27)

- Current main: `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`.
- PR #8 merged at `3ac82cec0bc285d6d5ca899e9c281dab97099e7f`.
- PR #9 merged at current main `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`.
- PR #9 branch: `feat/sprint-01-postgres-readiness-and-local-orchestration`.
- PR #9 exact head: `8bc55af8a5c73d40c4c9b363c2be65d81168dd63`.
- PR #9 exact-head Actions run [52022138141](https://github.com/amirali4602/persian-web-suite/actions/runs/52022138141): all seven jobs passed on the exact PR head.
- Post-merge main Actions run [52022386662](https://github.com/amirali4602/persian-web-suite/actions/runs/52022386662): success on exact main SHA.
- Issue #1 is closed; issue #2 remains open. No open PRs at the time of verification.

## Sprint 1 engineering deliverables

- Five independent React/Vite frontends and Express APIs.
- Five independent PostgreSQL Prisma schemas and OpenAPI descriptions.
- Separate liveness and real database readiness (`SELECT 1`, 503 on unavailable DB).
- PostgreSQL 16 Docker Compose and five isolated schemas.
- Root `npm run dev` starts all ten services.
- Frontend component tests, API tests, PostgreSQL integration tests and five-app Playwright smoke coverage.
- Dependency audit checks and Prisma transitive vulnerability remediation.
- Exact PR #9 CI run included all five app checks, repository metadata and Playwright smoke tests; all succeeded.

## Figma — outstanding hard acceptance gate

The Figma account connection/team plan is authenticated, but the available connected tools do not expose workspace file search/listing. File inspection requires a known file key. No canonical URLs, file keys, creation receipts or actual design page inventories were verified. Historical statements that create operations were issued do not prove file existence. No duplicates were created.

For all five apps (restaurant, cafe, bookstore, fashion, events), canonical URL/key, editable-file existence and design contents remain pending verification. Obtain the actual file URLs or a project/folder URL through the Figma workspace, then inspect each file before updating its app README. Record gaps against each app's IA, user-flow, desktop/mobile, design-system, RTL, responsive and accessibility requirements.

## Remaining acceptance tasks

1. Locate and verify five separate editable Figma files; do not create duplicates before checking.
2. Inspect actual page/layer contents and record canonical URL/key plus remaining design gaps in each app's Figma README; add verified links to app READMEs.
3. Review frontend tests, Playwright journeys and npm audit coverage/results against current source.
4. Revalidate Docker Compose, all-ten-process startup, PostgreSQL readiness and failure behavior when a Docker-capable runtime is available (CI already tested these paths on PR #9).
5. Update acceptance evidence and close issue #2 only after every Sprint 1 criterion passes.
6. Defer visual/manual acceptance to late QA/polish; user reviews all five apps together.

## Merge and QA policy

Automatic merge is authorized only when the latest exact PR head has passing CI, review is clean, no unresolved review threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge failing, stale, conflicted or unverified PRs. Visual/manual acceptance is deferred to late QA/polish.
