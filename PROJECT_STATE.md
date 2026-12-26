# Project State — Persian Web Suite

## Verified GitHub snapshot (2026-12-27)
- Repository: https://github.com/amirali4602/persian-web-suite
- Main SHA: `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- Main CI run [52014917979](https://github.com/amirali4602/persian-web-suite/actions/runs/52014917979) passed on that exact SHA.
- PR #3 (documentation/handoff policy) merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- Active implementation PR #6: https://github.com/amirali4602/persian-web-suite/pull/6
- PR #6 branch: `feat/sprint-01-five-app-foundations-verified`.
- PR #6 head: `ada985d50bbb29abf302f7907800d3221a443fdd`.
- CI run [52014235763](https://github.com/amirali4602/persian-web-suite/actions/runs/52014235763) passed on that exact head; all six jobs succeeded.
- PR #4 and #5 are closed as superseded and were not merged.
- Issues #1 (Sprint 0) and #2 (Sprint 1) remain open.
- PR #6 merged successfully at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- PR #7 (`docs/sprint-01-handoff-refresh`) is closed unmerged as superseded because it was stale/conflicted after PR #6 merged.
- Replacement PR #8: https://github.com/amirali4602/persian-web-suite/pull/8 — open, branch `docs/sprint-01-handoff-refresh-v2`, head `8b42e361ea2f32fea26aba05fe4690fd0a8a5a6c`, mergeable; CI run `52018311448` passed on that exact head before the final handoff wording corrections. Recheck the latest head and CI before merge.

## Product and architecture
Five independent Persian-first JavaScript apps: چاشنی (restaurant), کافه‌نگار (café), کتاب‌خانه (bookstore), پوشاک (fashion), رویدادینو (events/ticketing). React + Vite frontend, Node.js 22+ + Express backend, PostgreSQL + Prisma, REST/OpenAPI, JWT/secure password hashing, Vitest/RTL, Node tests/Supertest, Playwright, ESLint/Prettier, Docker Compose and GitHub Actions. JavaScript ES modules only; no TypeScript. Each app owns its UI, backend/domain, Prisma schema, tests, styles, docs and Figma file. No shared business UI/domain abstractions. Persian RTL, accessibility and responsive behavior are core requirements. Read `docs/PROJECT_CONTEXT.md` for full app-by-app scope.

## Sprint 1 implementation in PR #6
All five apps now have separate React/Vite landing pages, app-specific styles, dedicated Vite ports, independent Express APIs, health/localized metadata endpoints, Node API tests, PostgreSQL Prisma schema drafts, OpenAPI starter specs and .env.example files. Root README has an initial quickstart. CI validates repository metadata, builds each frontend, runs each API test suite and validates each Prisma schema.

| App | Frontend port | API port | Prisma |
|---|---:|---:|---|
| restaurant / چاشنی | 5173 | 41001 | Validated |
| cafe / کافه‌نگار | 5174 | 41002 | Validated after reverse relation fix |
| bookstore / کتاب‌خانه | 5175 | 41003 | Validated |
| fashion / پوشاک | 5176 | 41004 | Validated |
| events / رویدادینو | 5177 | 41005 | Validated |

## CI history
- PR #4 run [52013970907](https://github.com/amirali4602/persian-web-suite/actions/runs/52013970907) failed because root `node --test` discovered app tests before their dependencies were installed and imported servers auto-started listeners. Fixed root test script scope and direct-invocation server startup.
- PR #5 run [52014114450](https://github.com/amirali4602/persian-web-suite/actions/runs/52014114450) found a missing reverse relation in café schema. Added CafeMenuItem.cafe and cafeId.
- Final PR #6 run [52014235763](https://github.com/amirali4602/persian-web-suite/actions/runs/52014235763) passed all six jobs on exact head `ada985d50bbb29abf302f7907800d3221a443fdd`.

## Figma status
Figma account/team access is connected, but canonical URLs/keys for the five previously requested design files remain unverified. Do not mark Figma complete or create replacements blindly. Verify each file and record its actual URL/key in `apps/<app>/design/figma/README.md`.

## Remaining Sprint 1 work
- Verify five separate editable Figma files, capture canonical URLs/keys, and build/review core flows.
- Add a database readiness endpoint that actually connects to PostgreSQL; keep liveness separate.
- Add Docker Compose and all-app local orchestration.
- Review npm audit findings across all five backend dependencies and remediate/justify; café backend install reported 4 high-severity audit findings.
- Add frontend tests and Playwright smoke coverage.
- Defer visual/manual acceptance to late QA/polish sprints; the user will review all five app visuals then.
- Update docs and verify CI on the exact final PR head before automatic merge eligibility review.

## Mandatory continuation prompt
Copy this prompt into the next ChatGPT session and refresh all facts before acting.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

First refresh live GitHub state; never trust historical hashes/statuses without checking. Verify main SHA, recent commits, branches, open PRs, issues #1/#2, and Actions for the exact main SHA and every active PR head. Read README.md, PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SPRINT_STATUS.md, docs/CONTRIBUTING.md, ADRs, all five app READMEs and all five Figma READMEs. Inspect the repository tree before implementation.

Current snapshot to re-check:
- main SHA: 4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6; CI run 52014917979 passed on that exact SHA.
- PR #3 merged at 4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6.
- PR #6: https://github.com/amirali4602/persian-web-suite/pull/6 — merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.
- PR #6 head `ada985d50bbb29abf302f7907800d3221a443fdd`; CI run 52014235763 passed on that exact head (all six jobs).
- PR #7: https://github.com/amirali4602/persian-web-suite/pull/7 — closed unmerged as superseded.
- PR #8: https://github.com/amirali4602/persian-web-suite/pull/8 — replacement documentation PR; refresh live state and exact-head CI before acting.
- PR #4 and #5 are closed as superseded, not merged.
- Issues #1 and #2 remain open.
- PR #6 is merged at `4ea0eeaded0f469ac5d4a8789f54b02fb0bcd8b6`.

Project constraints:
- Five independent Persian-first apps: restaurant (چاشنی), café (کافه‌نگار), bookstore (کتاب‌خانه), fashion (پوشاک), events/ticketing (رویدادینو).
- JavaScript ES modules only; no TypeScript. React + Vite, Node.js 22+ + Express, PostgreSQL + Prisma, REST/OpenAPI, JWT/secure password hashing, Vitest/RTL, Node tests/Supertest, Playwright, ESLint/Prettier, Docker Compose and GitHub Actions.
- Each app owns its UI, API, domain logic, Prisma schema, tests, styles, README and distinct editable Figma file. Shared packages are generic infrastructure only; no shared business UI/domain abstractions.
- Persian is default. RTL, accessibility, keyboard use and responsive mobile/desktop behavior are mandatory.
- چاشنی: restaurant discovery, menu, reservations, orders, tracking, reviews and kitchen operations; premium dark/food-led visual identity.
- کافه‌نگار: QR table menu, mobile ordering, drink modifiers, barista queue, table operations and loyalty; warm minimal tactile identity.
- کتاب‌خانه: catalog/search, authors/publishers, cart/checkout, inventory, reading lists and reviews; literary/editorial identity.
- پوشاک: collections, campaigns, product galleries, size/color variants, stock, cart/checkout and order management; bold fashion-editorial identity.
- رویدادینو: event discovery, venue/seat selection, ticket booking, QR tickets, organizer dashboard and check-in; vibrant event-led identity.
- Every app needs a separate editable Figma file with IA, core flows, desktop/mobile layouts, design system, RTL/responsive/accessibility states. Verify canonical URLs/keys; do not invent or duplicate files.

Current Sprint 1 status:
- Five React/Vite frontends with separate app visual identities and Vite ports 5173–5177.
- Five Express APIs on ports 41001–41005, health and localized metadata endpoints, and two API smoke tests each.
- Five app-specific PostgreSQL Prisma schema drafts; all passed `prisma validate` on PR #6 exact head.
- Each API has `.env.example` and `openapi.yaml`; each app README documents initial run commands.
- Health currently checks liveness and whether DATABASE_URL is configured; it does not connect to PostgreSQL.
- No migrations, seeded demo data, auth, persisted domain endpoints, customer MVPs, frontend tests, Playwright or Docker Compose yet.
- Figma canonical URLs/keys remain unverified.
- Café backend npm install reported four high-severity audit findings; review all five backend audit results and remediate/justify.

Next ordered tasks:
1. Verify the five Figma files in the connected account; record exact canonical URLs/keys in each app design/figma README. Do not create duplicates blindly.
2. Add real PostgreSQL readiness checks separate from liveness, with tests and PostgreSQL CI service or integration setup.
3. Add Docker Compose and simultaneous all-app local orchestration, update README quickstart.
4. Review dependency audit results and fix or justify findings.
5. Add frontend tests and Playwright smoke journeys for all apps.
6. Defer visual/manual acceptance and Figma-to-implementation visual review until late QA/polish sprints; the user will review then.
7. Update docs and verify CI against the exact final PR head. ChatGPT is authorized to merge automatically when review is clean, CI passes on the exact head, and GitHub confirms the PR is conflict-free; otherwise fix blockers first.

At the end of every session, update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md; update docs/PROJECT_CONTEXT.md if decisions change; provide a complete ready-to-copy next-session prompt and save it in the repository. Merge policy: ChatGPT may merge a PR automatically after reviewing its changes and confirming that the exact current head has passing CI, is conflict-free, and has no unresolved risks. Never merge a failing, stale, draft, conflicted, or unverified PR. Visual/manual acceptance is deferred to late QA/polish sprints for user review.
```


