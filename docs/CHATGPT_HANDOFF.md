# ChatGPT Handoff — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

Read `docs/PROJECT_CONTEXT.md`, `PROJECT_STATE.md`, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md` and `docs/SPRINT_STATUS.md` before implementation.

## Verified GitHub snapshot (2026-12-27)
- Main SHA: `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- Main CI run [52014917979](https://github.com/amirali4602/persian-web-suite/actions/runs/52014917979) passed on that exact SHA.
- PR #3 is merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- Active implementation PR #6: https://github.com/amirali4602/persian-web-suite/pull/6
- PR #6 branch: `feat/sprint-01-five-app-foundations-verified`.
- PR #6 exact head: `ada985d50bbb29abf302f7907800d3221a443fdd`.
- CI run [52014235763](https://github.com/amirali4602/persian-web-suite/actions/runs/52014235763) passed on that exact PR head. All six jobs succeeded.
- PR #4 and #5 were closed as superseded, not merged.
- PR #7 was closed unmerged as stale/conflicted and superseded by PR #8.
- PR #8 is the replacement documentation PR; refresh its live head and exact-head CI before merging.
- Issues #1 and #2 remain open.
- PR #6 is merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`. Merge policy: ChatGPT may merge a PR automatically after reviewing its changes and confirming that the exact current head has passing CI, is conflict-free, and has no unresolved risks. Never merge a failing, stale, draft, conflicted, or unverified PR. Visual/manual acceptance is deferred to late QA/polish sprints for user review.

## Product scope
- چاشنی / restaurant: restaurant discovery, menu, reservations, orders, tracking, reviews and kitchen workflow. Premium dark/food-led identity.
- کافه‌نگار / cafe: QR table menu, mobile ordering, drink customization, barista queue, table operations and loyalty. Warm minimal tactile identity.
- کتاب‌خانه / bookstore: catalog/search, authors/publishers, cart/checkout, inventory, reading lists and reviews. Literary/editorial identity.
- پوشاک / fashion: collections, campaigns, product galleries, size/color variants, stock, cart/checkout and order management. Bold fashion-editorial identity.
- رویدادینو / events: event discovery, venue/seat selection, ticket booking, QR tickets, organizer dashboard and check-in. Vibrant event-led identity.

## Technical constraints
- JavaScript ES modules only; no TypeScript.
- React + Vite; Node.js 22+ + Express; PostgreSQL + Prisma; REST/OpenAPI.
- JWT and secure password hashing planned; safe token/cookie handling and authorization.
- Vitest/React Testing Library, Node test runner/Supertest, Playwright, ESLint, Prettier, Docker Compose and GitHub Actions.
- Each app owns its UI, backend, business domain, Prisma schema, tests, styles, README and Figma file. No shared business UI/domain abstractions.
- Persian default, correct RTL, responsive behavior, accessibility and keyboard navigation.

## Sprint 1 implementation in PR #6
Each app has its own React/Vite landing page, dedicated Vite config/port, Express API, health and localized metadata endpoints, Node API tests, PostgreSQL Prisma schema draft, OpenAPI starter and .env.example.

Frontend ports: restaurant 5173, cafe 5174, bookstore 5175, fashion 5176, events 5177. Backend ports: 41001–41005 in the same order.

The health endpoint is a liveness/configuration check and does NOT yet test a live PostgreSQL connection. There are no migrations, seeded demo data, authentication, persisted domain routes, full customer flows, frontend tests, Playwright journeys or Docker Compose yet.

## CI findings and fixes
- Initial PR #4 run [52013970907](https://github.com/amirali4602/persian-web-suite/actions/runs/52013970907) failed because root `node --test` discovered app tests before their per-app dependencies were installed; importing API server modules also started listeners during tests.
- Root test script is now scoped to `node --test test/*.test.js`.
- API servers start only when server.js is invoked directly, not when imported by tests.
- PR #5 run [52014114450](https://github.com/amirali4602/persian-web-suite/actions/runs/52014114450) found a missing reverse relation in the café Prisma schema.
- Added the optional CafeMenuItem.cafe relation and cafeId.
- Final PR #6 run [52014235763](https://github.com/amirali4602/persian-web-suite/actions/runs/52014235763) passed all six jobs on exact head `ada985d50bbb29abf302f7907800d3221a443fdd`.

## Figma blocker
Figma account/team access is connected, but canonical URLs/keys for the five previously requested design files are still not verified. Do not mark Figma complete or create replacements blindly. Verify each file and record its actual URL/key in each app's design/figma/README.md. This remains a Sprint 1 acceptance gate.

## Remaining Sprint 1 work
1. Verify five separate editable Figma files, capture canonical URLs/keys and build/review core flows.
2. Add database readiness checks that actually connect to PostgreSQL; keep liveness separate.
3. Add Docker Compose and documented simultaneous local run commands.
4. Review npm audit findings across all five backend dependencies and remediate/justify; café backend install reported 4 high-severity findings.
5. Add frontend tests and Playwright smoke coverage.
6. Defer visual/manual acceptance and Figma-to-implementation visual review until late QA/polish sprints; the user will review all five apps then.
7. Update docs and CI on the exact final PR head before automatic merge eligibility review.

## Mandatory closeout
At the end of every session, update root PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md; update docs/PROJECT_CONTEXT.md when decisions change; provide a complete ready-to-copy next-session prompt and save it in root PROJECT_STATE.md. Include exact SHAs, PR/CI evidence, changed paths, tests, Figma links or blockers, limitations, manual acceptance steps, ordered next tasks and the automatic-merge eligibility rule. Merge policy: ChatGPT may merge a PR automatically after reviewing its changes and confirming that the exact current head has passing CI, is conflict-free, and has no unresolved risks. Never merge a failing, stale, draft, conflicted, or unverified PR. Visual/manual acceptance is deferred to late QA/polish sprints for user review.
