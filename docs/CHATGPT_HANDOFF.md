# ChatGPT Handoff — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

Read `docs/PROJECT_CONTEXT.md` and `PROJECT_STATE.md` before implementation. This is the five-app independent JavaScript monorepo. The root `PROJECT_STATE.md` contains the current verified snapshot and complete copy-paste continuation prompt.

## Non-negotiable constraints
- JavaScript ES modules only; no TypeScript.
- React + Vite frontend; Node.js 22+ + Express backend; PostgreSQL + Prisma; REST/OpenAPI.
- Each app owns its UI, backend, business domain, Prisma schema, tests, styles, README and Figma file. No shared business UI/domain abstractions.
- Persian-first, RTL, responsive, accessible and keyboard-operable.
- Each app must have a separate editable Figma file. Verify canonical URL/key before claiming existence; never create duplicates blindly.
- Refresh live GitHub state every session and verify CI on exact commit SHAs.
- Never merge a PR without explicit user approval.
- At the end of every session, update persistent state/handoff docs and give a complete ready-to-copy next-session prompt.

## Apps
- چاشنی / restaurant: restaurant discovery, menu, reservations, orders, tracking, reviews and kitchen operations; premium dark/food-led visual identity.
- کافه‌نگار / cafe: QR table menu, mobile ordering, drink modifiers, barista queue, table operations and loyalty; warm minimal tactile identity.
- کتاب‌خانه / bookstore: catalog/search, authors/publishers, cart/checkout, inventory, reading lists and reviews; literary/editorial identity.
- پوشاک / fashion: collections, campaigns, product galleries, size/color variants, stock, cart/checkout and order management; bold fashion-editorial identity.
- رویدادینو / events: event discovery, venue/seat selection, ticket booking, QR tickets, organizer dashboard and check-in; vibrant event-led identity.

## Verified baseline before this sprint
- PR #3 merged: https://github.com/amirali4602/persian-web-suite/pull/3
- Merge commit: `0784d5254af37d2b602ee5fc0f33d2adf0f450ac`
- Main CI run `52013294027` passed on the merge commit.
- Sprint 1 branch: `feat/sprint-01-five-app-foundations`, created from that merge commit.
- Current sprint work: five React/Vite landing-page foundations, five Express APIs, app-specific Prisma schema drafts, OpenAPI descriptions, environment examples, API tests, and an expanded CI matrix.
- Current branch head must be refreshed before using this handoff; check GitHub for exact current SHA and CI.

## Ports
| App | Frontend | API |
|---|---:|---:|
| restaurant | 5173 | 41001 |
| cafe | 5173 (Vite default; adjust to 5174 if running alongside) | 41002 |
| bookstore | 5173 (Vite default; adjust to 5175 if running alongside) | 41003 |
| fashion | 5173 (Vite default; adjust to 5176 if running alongside) | 41004 |
| events | 5173 (Vite default; adjust to 5177 if running alongside) | 41005 |

Note: Root README's frontend port column is intended for simultaneous runs, but Vite currently uses its default 5173 in each separate app. Set each Vite `server.port` explicitly before relying on those simultaneous port values.

## Implementation paths
Every app now has or is being scaffolded with:
- `frontend/package.json`, `frontend/index.html`, `frontend/src/main.jsx`, `frontend/src/App.jsx`, `frontend/src/styles.css`
- `backend/package.json`, `backend/src/server.js`, `backend/test/server.test.js`
- `backend/prisma/schema.prisma`, `backend/.env.example`, `backend/openapi.yaml`
- app README quickstart

Backend `GET /api/health` and `GET /api/v1` are starter endpoints. Current health handler only reports whether DATABASE_URL is configured; it does not open a real database connection yet. Prisma schemas are drafts and require validation/migrations and review. Authentication, persistence, full API resources, migrations, frontend tests and Playwright journeys are not implemented yet.

## Figma blocker
Figma account/team access is connected, but canonical file URLs/keys for the five previously requested files have not been verified. Do not mark Figma complete or create replacements blindly. Find/verify each file and record its actual URL/key in `apps/<app>/design/figma/README.md`. The app-specific Figma files remain a Sprint 1 acceptance gate.

## Current sprint workflow
1. Refresh current main SHA, this branch head, PR state, issues and Actions.
2. Run/inspect CI for the exact PR head. Fix failures, especially Prisma schema validation and Vite builds.
3. Review each app's own design and architecture; do not normalize the five visual identities.
4. Verify Figma files and record canonical links.
5. Update root `PROJECT_STATE.md`, `docs/CHATGPT_HANDOFF.md`, `docs/SPRINT_STATUS.md`, and `docs/PROJECT_CONTEXT.md` if decisions change.
6. Create/maintain a focused PR. Never merge without explicit user approval.

## Mandatory closeout
Every assistant development session must end with a complete copy-paste prompt for the next session and persist that prompt in `PROJECT_STATE.md`. Include exact main/branch/PR SHAs, CI run IDs and conclusions, changed files, tests, Figma links or blockers, limitations, manual acceptance steps, ordered next tasks and the no-merge rule.
