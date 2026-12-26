# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | Completed baseline; follow-up hardening may continue | Root docs, repo validation, contribution standards and CI established. PR #3 merged. |
| 1 — App foundations + Figma | In progress | Independent frontend/API foundations are being added for all five apps. Figma URL verification remains outstanding. |
| 2 — Customer MVP | Not started | Distinct customer journeys. |
| 3 — Domain workflows | Not started | App-specific business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards and permissions. |
| 5 — Advanced capabilities | Not started | Simulated payments, notifications, analytics and loyalty where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma review. |
| 7 — Delivery | Not started | Deployment, demos and releases. |

## Merged foundation
- PR #3 merged: https://github.com/amirali4602/persian-web-suite/pull/3
- Merge commit: `0784d5254af37d2b602ee5fc0f33d2adf0f450ac`
- CI run `52013294027` passed on that exact merge commit.

## Sprint 1 implementation
Branch: `feat/sprint-01-five-app-foundations` (refresh current head before reporting).

Expected foundation files per app:
- React/Vite: `frontend/package.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles.css`
- Express: `backend/package.json`, `src/server.js`, `test/server.test.js`
- PostgreSQL/Prisma: `backend/prisma/schema.prisma`
- Operations: `backend/.env.example`, `backend/openapi.yaml`, app README

The backend starter health route reports service status and whether DATABASE_URL is configured; it does not yet verify a live PostgreSQL connection. Prisma schema drafts need validation. Full persistence, auth, domain endpoints and user workflows remain future tasks.

## App matrix

| App | Frontend identity | API | Prisma draft | API test | Figma canonical URL |
|---|---|---|---|---|---|
| restaurant / چاشنی | Premium dark, food-led | 41001 | Restaurant/branch/menu/reservation/order | Health + locale | Pending verification |
| cafe / کافه‌نگار | Warm, minimal, QR-first | 41002 | Cafe/table/menu/modifier/order | Health + locale | Pending verification |
| bookstore / کتاب‌خانه | Literary/editorial | 41003 | Author/publisher/book/reading list/review | Health + locale | Pending verification |
| fashion / پوشاک | Bold fashion-editorial | 41004 | Collection/product/variant/campaign/order | Health + locale | Pending verification |
| events / رویدادینو | Vibrant event-led | 41005 | Organizer/venue/event/ticket type/booking | Health + locale | Pending verification |

## CI
The workflow now has a five-app matrix intended to install each frontend/backend, build each frontend, run each API test suite and validate each Prisma schema. Confirm the result on the exact latest PR head; no passing result is claimed until the run completes.

## Mandatory handoff rule
Every development session/sprint must end with a complete ready-to-copy continuation prompt for the next ChatGPT session. The authoritative current prompt is in root `PROJECT_STATE.md`. Keep it current and provide it to the user.
