# ChatGPT Handoff — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

Read `PROJECT_STATE.md`, `docs/PROJECT_CONTEXT.md`, `docs/CHATGPT_HANDOFF.md`, `docs/SPRINT_STATUS.md`, `docs/ROADMAP.md` and `docs/ARCHITECTURE.md` before development. Inspect the latest merged repository state; never rely on stale hashes.

## Latest verified GitHub state — 2026-12-27

- Main: `4c465ba3cdf7566540eaf61d96091631e93f7afb` (PR #12 merge commit).
- PR #11 merged at `c3db807ef46654b2baefa7fcc77c4237e60283fc`; exact head `fbca6b9a0cab6c8c0f63feabe8f21bf30bb6c202`; exact-head Actions run [52026414056](https://github.com/amirali4602/persian-web-suite/actions/runs/52026414056) passed all seven jobs.
- PR #12 merged at `4c465ba3cdf7566540eaf61d96091631e93f7afb`; exact head `5a7d2fa2d6c57fb0f53e3817095f2fe781b696c1`; exact-head Actions run [52030690615](https://github.com/amirali4602/persian-web-suite/actions/runs/52030690615) passed all seven jobs.
- Post-merge main Actions run [52031018557](https://github.com/amirali4602/persian-web-suite/actions/runs/52031018557) is running on exact main SHA; six app/Playwright jobs were still in progress at last check.
- No open PRs. Issue #1 closed; issue #2 remains open.
- Recheck all state at session start.

## Product and engineering requirements

Five independent Persian-first apps:
1. Chashni / چاشنی — restaurant discovery, menu, reservation, checkout/order tracking, kitchen operations.
2. Cafe Negar / کافه‌نگار — QR menu, drink customization, table ordering/status, barista queue, loyalty.
3. Ketabkhane / کتاب‌خانه — search/catalogue, book detail, author/publisher, cart/checkout, reading lists/reviews, inventory.
4. Pooshak / پوشاک — fashion campaigns, asymmetric editorial merchandising, product galleries/variants, cart/checkout, tracking.
5. Roydadino / رویدادینو — event discovery, date navigation, event details, seat/ticket checkout, QR tickets, check-in, organizer dashboard.

Stack: JavaScript ES modules only; React + Vite; Node.js + Express; PostgreSQL + Prisma; REST/OpenAPI. Each app owns its UI, domain, backend, schema, tests, documentation, visual identity and design system. No shared business UI/domain abstractions and no recolored shared template. Persian RTL, responsive desktop/mobile behavior, accessibility and keyboard operation are mandatory.

## Engineering foundation already merged

- Five independent frontend/API foundations, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose with five isolated schemas.
- Separate liveness at `/api/health` and Prisma `SELECT 1` readiness at `/api/health/ready` (503 when unavailable).
- Root `npm run dev` starts all ten frontend/API processes.
- Vitest + React Testing Library, API tests, PostgreSQL integration tests, five-app Playwright smoke tests.
- Root and per-app high-severity dependency audits.
- PR #11 adds one database-independent readiness failure test per app.
- Exact-head PR #11 and post-merge main CI both passed seven jobs.

## Known engineering gaps

- Frontend tests are shallow shell checks (three assertions per app); no meaningful customer interaction coverage yet.
- Playwright checks Persian lang/RTL, visible main/h1 and API liveness. It does not cover customer journeys, mobile viewports, keyboard accessibility or full readiness scenarios.
- `npm audit --audit-level=high` passes, but machine-readable advisory reports/counts are not retained.
- No local Docker-capable runtime or local test run was performed in the last session.

## Figma — first priority, still blocked

Known existing keys supplied by the user:
- Chashni: `p1okJQINw7XaEWQQyMy4TV`
- Cafe Negar: `jXA9ic3ahFlTrqxMU761C0`
- Ketabkhane: `fa3m5wQe1LXHtM4I5NyiPy`
- Pooshak: `gKseHyMiRuhn5mdkP9dwgd`
- Roydadino: `ljgFHtRhlMkL9juzUbJXuU`

Do not touch older duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

The last session created a Figma session but the first metadata read was rejected by the Figma MCP Starter-plan tool-call limit. No metadata, screenshot, page inventory or edits were returned. Do not state that designs were inspected or changed. Do not ask the user to resend keys or URLs.

When Figma access resets:
1. Inspect metadata and screenshots for all five existing files.
2. Redesign them so their layouts are genuinely different, not merely recolored shared templates.
3. Vary header proportions, page hierarchy, grids, carousel counts, navigation and image treatments.
4. Preserve Persian RTL, app identity and editable Figma layers.
5. Verify changes and update all five Figma READMEs with canonical links, keys, page inventories, actual design coverage and remaining gaps. Link verified files from app READMEs.

Design directions:
- Chashni: photography-led restaurant editorial layout.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore layout.
- Cafe Negar: minimal, warm, menu-focused café layout.
- Roydadino: dynamic event discovery, date navigation and varied event cards.

## Remaining Sprint 1

1. Complete Figma inspection, five distinct redesigns and verification.
2. Update all five Figma READMEs and app README references.
3. Review remaining acceptance criteria and engineering gaps against current source.
4. Close issue #2 only after every hard acceptance requirement passes.
5. Start Sprint 2 customer journeys only after Sprint 1 is accepted.
6. Do not perform visual/manual acceptance on the user's behalf; the user will review all five apps together.

## Working agreement

- Use focused branches and PRs.
- Auto-merge only if exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Never merge failing, stale, conflicted or unverified PRs.
- Update `PROJECT_STATE.md`, `docs/CHATGPT_HANDOFF.md` and `docs/SPRINT_STATUS.md` after meaningful work.
- Always finish with a complete next-session prompt.
- Do not invent file links, SHAs, CI results, screenshots or completion claims.

## Ready-to-copy next-session prompt

```text
Continue Persian Web Suite:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state: main SHA, open PRs, issues, branches, Actions and exact-head checks.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md and docs/ARCHITECTURE.md.
3. Inspect the latest merged repository state and all five Figma READMEs.
4. Retry Figma metadata access first. The last session hit the Starter-plan Figma MCP tool-call limit.
5. Do not ask the user to resend file URLs or keys. Do not touch older duplicate Chashni file u2lA8s02kzQ5Iyl4Kmbdos.

LATEST VERIFIED STATE (recheck)
- Main: 4c465ba3cdf7566540eaf61d96091631e93f7afb (PR #12 merge commit).
- PR #11 merged at c3db807ef46654b2baefa7fcc77c4237e60283fc; head fbca6b9a0cab6c8c0f63feabe8f21bf30bb6c202; exact-head run 52026414056 passed all seven jobs.
- PR #12 merged at 4c465ba3cdf7566540eaf61d96091631e93f7afb; head 5a7d2fa2d6c57fb0f53e3817095f2fe781b696c1; exact-head run 52030690615 passed all seven jobs.
- Post-merge main run 52031018557 was still running on exact main SHA at last check.
- No open PRs. Issue #2 remains open; issue #1 closed.

KNOWN FIGMA KEYS
- Chashni: p1okJQINw7XaEWQQyMy4TV
- Cafe Negar: jXA9ic3ahFlTrqxMU761C0
- Ketabkhane: fa3m5wQe1LXHtM4I5NyiPy
- Pooshak: gKseHyMiRuhn5mdkP9dwgd
- Roydadino: ljgFHtRhlMkL9juzUbJXuU
These are user-provided identifiers; metadata still needs verification.

FIGMA DESIGN DIRECTIONS
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation and varied event cards.
Make layouts genuinely distinct; vary header proportions, hierarchy, grids, carousel counts, navigation and image treatments. Preserve Persian RTL, identity and editable layers.

WHEN ACCESS RETURNS
- Inspect metadata/screenshots for all five existing files.
- Redesign, then verify the edits.
- Update all five Figma READMEs with verified canonical links, file keys, page inventories, actual design coverage and gaps; link them from app READMEs.
- Do not claim edits unless verified by Figma results.

REMAINING WORK
- Finish Figma work and documentation.
- Review Sprint 1 acceptance; close issue #2 only when all hard gates pass.
- Then begin Sprint 2 customer journeys.

WORKING AGREEMENT
- Focused branches and PRs.
- Auto-merge only with exact-head passing CI, clean reviews, no unresolved threads/material risks, mergeability and non-draft/non-stale status.
- Do not perform visual/manual acceptance on the user's behalf.
- Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md after meaningful work.
- Always finish with a complete next-session prompt.
```
