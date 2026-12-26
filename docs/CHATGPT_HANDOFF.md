# ChatGPT Handoff

## Purpose
Continue building five distinct Persian-first full-stack JavaScript applications in https://github.com/amirali4602/persian-web-suite. Read `docs/PROJECT_CONTEXT.md` and `PROJECT_STATE.md` before implementation. `PROJECT_STATE.md` contains the complete current snapshot and full copy-paste continuation prompt; keep it synchronized with this handoff.

## Non-negotiable constraints
- JavaScript ES modules only; no TypeScript.
- React + Vite frontend; Node.js 22+ + Express backend; PostgreSQL + Prisma; REST/OpenAPI.
- JWT authentication, secure password hashing, safe cookie/token handling and authorization.
- Vitest + React Testing Library, Node test runner/Supertest, Playwright, ESLint, Prettier, Docker Compose and GitHub Actions.
- Five independent product identities, business domains, UIs, schemas, tests, styles, docs and editable Figma files. Shared code is limited to generic infrastructure/configuration.
- Persian default language; correct RTL, responsive behavior, accessibility and keyboard navigation.
- Every app must have a dedicated editable Figma file. Verify canonical URL/key before claiming existence; never create duplicates blindly or invent links.
- Refresh live GitHub state every session and verify CI against exact commit SHAs.
- Never merge a PR without explicit user approval. “Continue” is not merge approval.
- At the end of every session, update project state/handoff/sprint status and provide a complete ready-to-copy next-session prompt. The authoritative full prompt is stored in `PROJECT_STATE.md`.

## Products
- چاشنی / restaurant: discovery, menu, reservations, orders, tracking, reviews, kitchen operations. Premium dark/food-led visual identity.
- کافه‌نگار / café: QR menu, mobile table ordering, drink modifiers, barista queue, table operations, loyalty. Warm minimal tactile identity.
- کتاب‌خانه / bookstore: catalog/search, authors/publishers, cart/checkout, inventory, reading lists, reviews. Literary/editorial identity.
- پوشاک / fashion: collections, campaigns, galleries, size/color variants, stock, cart/checkout, order management. Bold fashion-editorial identity.
- رویدادینو / events: discovery, venue/seat selection, ticket booking, QR tickets, organizer dashboard and check-in. Vibrant event-led identity.

## Verified GitHub snapshot (2026-12-26)
- Main SHA: `7f37b4b33f86a5c62c0b591ec24f98196bfb942b`.
- Main CI run [52006851671](https://github.com/amirali4602/persian-web-suite/actions/runs/52006851671): success on that SHA.
- PR #3: https://github.com/amirali4602/persian-web-suite/pull/3
- Branch: `docs/continuation-prompt-and-figma-policy`
- Latest PR head: `d69b1660c430344ec5f7f34ef59ecc35f2bd7078`
- PR CI run [52011731225](https://github.com/amirali4602/persian-web-suite/actions/runs/52011731225): success on that exact head.
- Previous PR run [52011411488](https://github.com/amirali4602/persian-web-suite/actions/runs/52011411488) failed due to a stale regex assertion in `test/repository.test.js`. The test was corrected and the later run passed.
- PR #3 is open and unmerged. User has not approved merge.
- Issues #1 (Sprint 0) and #2 (Sprint 1) are open.
- Only branches observed: main and `docs/continuation-prompt-and-figma-policy`.

## Implementation state
The verified main tree contains root documentation/configuration, validation and a small Node test suite, five app READMEs and five Figma handoff README files. It does not yet contain app-specific `frontend/`, `backend/`, Prisma schemas or runnable runtime scaffolds. Sprint 0 remains in progress; Sprint 1 has not started.

## Figma connection and verification blocker
Figma `whoami` confirms the account is connected to the team “Amirali Mhdypr's team” with Full seat/admin access. Five file-creation operations were previously reported, but canonical URLs/keys were not captured. The available Weave workspace search reports that this account is not linked to Weave; this is a separate integration path and does not prove whether the five Figma files exist. Verify the files using a supported Figma file listing/search capability before creating replacements. Record real URLs/keys in each app's `design/figma/README.md`.

## Immediate next action
PR #3 is documentation-only and its latest CI is green. Request explicit user approval to merge it; do not merge without approval. Once approved/merged, refresh main SHA and CI, then begin Sprint 1 from the updated main. Do not close Sprint 0 or Sprint 1 issues until their acceptance criteria pass.

## Session closeout
Update `PROJECT_STATE.md`, this file and `docs/SPRINT_STATUS.md` after meaningful work. If product decisions or requirements change, update `docs/PROJECT_CONTEXT.md`. Always provide the full copy-paste continuation prompt to the user; maintain its authoritative copy in `PROJECT_STATE.md`. Keep exact SHAs, run IDs, conclusions, PR state, Figma links/blockers, changed paths, tests and next acceptance criteria current.
