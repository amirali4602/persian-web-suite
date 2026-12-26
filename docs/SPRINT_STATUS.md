# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Baseline completed | Root docs, repository validation, contribution standards and CI established; PR #3 merged. |
| 1 — App foundations + Figma | In progress | Five independent React/Vite + Express + Prisma foundations are implemented and CI-validated in PR #6. Figma verification, DB readiness and local orchestration remain outstanding. |
| 2 — Customer MVP | Not started | Distinct customer journeys. |
| 3 — Domain workflows | Not started | App-specific business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma review. |
| 7 — Delivery | Not started | Deployment, demos and releases. |

## Merged foundation
- PR #3 merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- Main CI run [52014917979](https://github.com/amirali4602/persian-web-suite/actions/runs/52014917979) passed on that exact SHA.

## Sprint 1 PR
- PR #6: https://github.com/amirali4602/persian-web-suite/pull/6
- Branch: `feat/sprint-01-five-app-foundations-verified`
- Head: `ada985d50bbb29abf302f7907800d3221a443fdd`
- CI run [52014235763](https://github.com/amirali4602/persian-web-suite/actions/runs/52014235763): all six jobs passed on exact head.
- PR #4 and #5 are closed as superseded, not merged.
- PR #7 is closed unmerged as stale/conflicted and superseded by PR #8.
- PR #6 is merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`. Safe PRs may be merged automatically after exact-head CI and code review pass.

## App matrix

| App | Frontend identity | API | Prisma schema | API tests | Figma canonical URL |
|---|---|---:|---|---|---|
| restaurant / چاشنی | Premium dark/food-led | 41001 | Validated | 2 passed | Pending verification |
| cafe / کافه‌نگار | Warm QR café | 41002 | Validated after reverse relation fix | 2 passed | Pending verification |
| bookstore / کتاب‌خانه | Literary/editorial | 41003 | Validated | 2 passed | Pending verification |
| fashion / پوشاک | Bold fashion-editorial | 41004 | Validated | 2 passed | Pending verification |
| events / رویدادینو | Vibrant event-led | 41005 | Validated | 2 passed | Pending verification |

Frontend ports are 5173–5177 in app order. Each app has an independent React/Vite frontend, Express API, health and localized metadata endpoints, Node tests, `.env.example`, OpenAPI starter and separate Prisma schema.

## CI scope
GitHub Actions validates the repository, builds all five frontends, runs each API test suite and validates all five Prisma schemas. Final verified PR #6 run: 52014235763, all jobs success on head ada985d50bbb29abf302f7907800d3221a443fdd.

## Remaining Sprint 1 acceptance
- Verify five separate editable Figma files, capture canonical URLs/keys and build/review core flows.
- Add database readiness checks that actually connect to PostgreSQL; keep liveness separate.
- Add Docker Compose and documented simultaneous local run commands.
- Review npm audit findings across all five backend dependencies and remediate/justify.
- Add basic frontend tests and Playwright smoke coverage.
- Defer visual/manual acceptance and Figma-to-implementation review until late QA/polish sprints; the user will review then.
- Update docs and CI on exact final PR head before automatic merge eligibility review.

## Mandatory handoff rule
Every development session/sprint must end with a complete ready-to-copy continuation prompt for the next ChatGPT session. The authoritative current prompt is in root `PROJECT_STATE.md`. Keep it current and provide it to the user. Merge policy: ChatGPT may merge a PR automatically after reviewing its changes and confirming that the exact current head has passing CI, is conflict-free, and has no unresolved risks. Never merge a failing, stale, draft, conflicted, or unverified PR. Visual/manual acceptance is deferred to late QA/polish sprints for user review.
