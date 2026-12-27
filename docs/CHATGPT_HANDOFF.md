# ChatGPT Handoff — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

Read `PROJECT_STATE.md`, `docs/PROJECT_CONTEXT.md`, `docs/CHATGPT_HANDOFF.md`, `docs/SPRINT_STATUS.md`, `docs/ROADMAP.md` and `docs/ARCHITECTURE.md` before development. Inspect the latest merged repository state; never rely on stale hashes.

## Latest verified GitHub state — 2026-12-27 (refreshed after PR #19)

- Main: `2679cb02b74f7046acdf074bbd9d6473b804d667` (PR #19 squash merge).
- PR #14 exact head `cfd6df47c6e9d21ab42917884b4ceee97c5099d4`; run 52081320448 passed all seven jobs; merge commit `218c19de740d90eeac28b5732371343df106ccdf`.
- PR #15 exact head `7458ff8582695de214a08e851b66065db8b54f4a`; run 52113841395 passed all seven jobs; merge commit `6d53969960b1664a7e462e7d0c3c93e9a7e46877`.
- PR #18 exact head `4f1120c81663d993763c8968c8492e6069c3cac5`; run 52114850755 passed all seven jobs; merge commit `4395dfab82b0da250e68c2e5123f0316e6d62a6c`.
- PR #17 exact head `9ebe6d7102d8eee063babfb02feb0d575caf9e9e`; run 52114918609 passed all seven jobs; merge commit `349782ed141f7af9930ca3fc301e9f4d2edb2dd5`.
- PR #16 exact head `e2e3f34140b94d4e366f753232c04af7dbf47ff5`; run 52115475408 passed all seven jobs; merge commit `274832f753bf0464b2d8c83ae447d75c6d9dda1b`.
- PR #19 exact head `66f374356fabd85c02aeb748b5ccedd508131dd2`; run 52115929168 passed all seven jobs; merge commit `2679cb02b74f7046acdf074bbd9d6473b804d667`.
- Main post-PR16 run 52115846509 passed all seven jobs on 274832f753bf0464b2d8c83ae447d75c6d9dda1b; latest main run 52116231440 passed all seven jobs on exact main SHA 2679cb02b74f7046acdf074bbd9d6473b804d667.
- PR #13, #14 and #15 remain merged; post-merge main runs 52113238864, 52114039980 and 52115327285 passed all seven jobs.
- No open PRs at the last live check. Issue #2 remains open; issue #1 is closed.
- Figma metadata retry was blocked by the Starter-plan MCP call limit. The user explicitly authorized proceeding with existing designs and deferring major redesign until later; no Figma inspection or edits are claimed.

The earlier snapshot below is historical; the refreshed facts above are authoritative until the next live refresh.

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

## Sprint 2 progress

PR #15 delivered Chashni's first customer-facing prototype: search, category filtering, restaurant cards, menu dialogs, in-memory basket and demo reservation. Five interaction tests passed; all seven exact-head CI jobs passed on 7458ff8582695de214a08e851b66065db8b54f4a. PR #17 delivered Cafe Negar QR table identification, searchable/filterable menu, drink size/milk/sweetness/extras customization, live pricing, in-memory basket and demo barista confirmation. Five interaction tests passed; all seven exact-head CI jobs passed on 9ebe6d7102d8eee063babfb02feb0d575caf9e9e. PR #18 stabilized root multi-app API startup and passed all seven exact-head checks including Playwright. Both app journeys are frontend-only prototypes: no persistence, real reservation/POS integration or payment processing. Next: Ketabkhane catalogue/search journey, then Pooshak and Roydadino.

## Known engineering gaps

- Frontend tests are shallow shell checks (three assertions per app); no meaningful customer interaction coverage yet.
- Playwright checks Persian lang/RTL, visible main/h1 and API liveness. It does not cover customer journeys, mobile viewports, keyboard accessibility or full readiness scenarios.
- `npm audit --audit-level=high` passes, but machine-readable advisory reports/counts are not retained.
- No local Docker-capable runtime or local test run was performed in the last session.

## Figma — redesign deferred by user; metadata still blocked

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

## Remaining Sprint 1 / Figma acceptance

- Keep issue #2 open until all five existing files and canonical references are verified and the Figma hard acceptance requirements pass.
- Per the user's explicit instruction, continue Sprint 2 using the existing designs; defer major redesign and final design verification to a later phase.
- When Figma access returns, inspect and redesign the five files distinctly, update each Figma README and app README links with verified evidence.
- The user performs final visual/manual acceptance of all five applications together during late QA/polish.

## Working agreement

- Use focused branches and PRs.
- Auto-merge only if exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Never merge failing, stale, conflicted or unverified PRs.
- Update `PROJECT_STATE.md`, `docs/CHATGPT_HANDOFF.md` and `docs/SPRINT_STATUS.md` after meaningful work.
- Always finish with a complete next-session prompt.
- Do not invent file links, SHAs, CI results, screenshots or completion claims.

## Mandatory next-session prompt

Copy the complete prompt below into the next ChatGPT session.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state: main SHA, open PRs, issues, branches, Actions and exact-head checks. Do not rely on this snapshot without rechecking.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md and docs/ARCHITECTURE.md.
3. Inspect the latest merged repository state and the five app Figma READMEs.
4. Retry Figma metadata access first. It was blocked by the Figma MCP Starter-plan tool-call limit on 2026-12-27. Do not ask the user to resend keys or URLs.
5. Do not touch the older duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos.

LATEST VERIFIED GITHUB STATE (RECHECK)
- Main: 2679cb02b74f7046acdf074bbd9d6473b804d667 (PR #19 squash merge).
- PR #14 merged: exact head cfd6df47c6e9d21ab42917884b4ceee97c5099d4; exact-head run 52081320448 passed all seven jobs; merge commit 218c19de740d90eeac28b5732371343df106ccdf.
- PR #15 merged: exact head 7458ff8582695de214a08e851b66065db8b54f4a; exact-head run 52113841395 passed all seven jobs; merge commit 6d53969960b1664a7e462e7d0c3c93e9a7e46877.
- PR #18 merged: exact head 4f1120c81663d993763c8968c8492e6069c3cac5; exact-head run 52114850755 passed all seven jobs; merge commit 4395dfab82b0da250e68c2e5123f0316e6d62a6c.
- PR #17 merged: exact head 9ebe6d7102d8eee063babfb02feb0d575caf9e9e; exact-head run 52114918609 passed all seven jobs; merge commit 349782ed141f7af9930ca3fc301e9f4d2edb2dd5.
- PR #16 merged: exact head e2e3f34140b94d4e366f753232c04af7dbf47ff5; exact-head run 52115475408 passed all seven jobs; merge commit 274832f753bf0464b2d8c83ae447d75c6d9dda1b.
- PR #19 merged: exact head 66f374356fabd85c02aeb748b5ccedd508131dd2; exact-head run 52115929168 passed all seven jobs; merge commit 2679cb02b74f7046acdf074bbd9d6473b804d667.
- Main post-PR16 CI run 52115846509 passed all seven jobs on 274832f753bf0464b2d8c83ae447d75c6d9dda1b.
- Latest post-merge main CI run 52116231440 passed all seven jobs on exact main SHA 2679cb02b74f7046acdf074bbd9d6473b804d667.
- PR #13 merged at c57741f24a505a6034d354c35e643dfa4d2cc1a1; exact-head run 52031181546 passed all seven jobs.
- PR #14 post-merge main CI 52113238864 passed all seven jobs; PR #15 post-merge main CI 52114039980 passed all seven jobs; PR #17 post-merge main CI 52115327285 passed all seven jobs.
- No open PRs at the last live check. Issue #2 remains open; issue #1 is closed. Refresh all open PRs and issues before new work.

CURRENT SPRINT
- Sprint 1 engineering foundation is complete. Figma redesign/verification remains open and deferred by the user's explicit instruction: continue using the five existing designs now and change/refine them later.
- Sprint 2 is in progress. Three of five apps now have customer-facing frontend prototypes:
  - Chashni (PR #15): restaurant search, category filters, menu detail, in-memory basket and demo reservation.
  - Cafe Negar (PR #17): QR table query (?table=07), menu search/category filters, drink size/milk/sweetness/extras customization, live price calculation, in-memory table basket and demo barista-order confirmation.
  - Ketabkhane (PR #19): search by title/author/publisher/subject, genre filters, sorting, book details, wishlist/reading list, in-memory basket and demo checkout.
- Each prototype has focused interaction tests: Chashni five, Cafe Negar five, Ketabkhane seven. All three exact-head CI runs passed all seven repository jobs; five-app Playwright smoke tests passed.
- PR #18 changed the root orchestrator to launch APIs with stable start scripts (frontends retain dev scripts) to avoid Node --watch restart races. Exact-head and post-merge CI passed all seven jobs.
- These three journeys are frontend-only prototypes. Their data and basket/reading/reservation/order state are in-memory; no API persistence, payment, real reservations, POS/barista integration, inventory reservation or shipping integration is claimed.
- Next focused implementation: Pooshak fashion customer journey — campaign/collection browsing, product variants (size/color), product detail, wishlist and demo cart. Preserve the existing fashion app identity and keep its implementation independent.
- Then implement Roydadino event discovery with date navigation, varied event cards and a distinct event detail/ticket-selection journey.
- Keep issue #2 open until its Figma hard acceptance requirements are actually verified. The user's design deferral allows Sprint 2 implementation to proceed; it does not mark Figma acceptance complete.

FIGMA FILES — USER-PROVIDED KEYS, NOT YET VERIFIED
- Chashni: p1okJQINw7XaEWQQyMy4TV
- Cafe Negar: jXA9ic3ahFlTrqxMU761C0
- Ketabkhane: fa3m5wQe1LXHtM4I5NyiPy
- Pooshak: gKseHyMiRuhn5mdkP9dwgd
- Roydadino: ljgFHtRhlMkL9juzUbJXuU
Do not touch duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos. No Figma metadata, screenshot, page inventory or edits were obtained because the Starter-plan call limit blocked access. Continue with existing designs and defer redesign, but never claim verification or modification without evidence.

LATER FIGMA REFINEMENT DIRECTIONS
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation and varied cards.
When access returns, make the five layouts genuinely different, vary hierarchy/header/grid/navigation/image treatment, preserve Persian RTL and editable layers, verify actual contents, then update all five Figma READMEs and app README links with canonical verified URLs and real coverage. Do not create duplicates.

WORKING AGREEMENT
- JavaScript ES modules only.
- Five independent Persian-first apps; no shared business UI/domain abstractions or recolored common template.
- Use focused branches and PRs.
- Use GitHub Actions for validation; verify every result against the exact current commit SHA.
- Automatic merging is authorized only when exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md and roadmap after meaningful milestones.
- Visual/manual acceptance of all five apps remains the user's responsibility during the later QA/polish stage.
- Always finish with a complete next-session prompt.
```

Copy the complete prompt below into the next ChatGPT session.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state: main SHA, open PRs, issues, branches, Actions and exact-head checks. Do not rely on this snapshot without rechecking.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md and docs/ARCHITECTURE.md.
3. Inspect the latest merged repository state and the five app Figma READMEs.
4. Retry Figma metadata access first. It was blocked by the Figma MCP Starter-plan tool-call limit on 2026-12-27. Do not ask the user to resend keys or URLs.
5. Do not touch the older duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos.

LATEST VERIFIED GITHUB STATE (RECHECK)
- Main: 6d53969960b1664a7e462e7d0c3c93e9a7e46877 (PR #15 squash merge).
- PR #14 merged: https://github.com/amirali4602/persian-web-suite/pull/14
  - exact head cfd6df47c6e9d21ab42917884b4ceee97c5099d4
  - exact-head run 52081320448 passed all seven jobs
  - merge commit 218c19de740d90eeac28b5732371343df106ccdf
- PR #15 merged: https://github.com/amirali4602/persian-web-suite/pull/15
  - exact head 7458ff8582695de214a08e851b66065db8b54f4a
  - exact-head run 52113841395 passed all seven jobs
  - merge commit 6d53969960b1664a7e462e7d0c3c93e9a7e46877
- Post-merge main CI run 52114039980 was queued on exact main SHA 6d53969960b1664a7e462e7d0c3c93e9a7e46877; refresh and verify all seven jobs.
- PR #13 merged at c57741f24a505a6034d354c35e643dfa4d2cc1a1; exact-head run 52031181546 passed all seven jobs.
- PR #14 post-merge main CI run 52113238864 passed all seven jobs on its merge SHA 218c19de740d90eeac28b5732371343df106ccdf.
- Issue #2 remains open; issue #1 is closed. Refresh open PRs and issues before starting new work.

CURRENT SPRINT
- Sprint 1 engineering foundation is complete. Figma redesign/verification remains open and deferred by the user's explicit instruction: continue using the five existing designs now and change/refine them later.
- Sprint 2 is in progress. PR #15 delivered Chashni's first customer-facing frontend slice.
- Chashni now has search, category filters, restaurant cards, menu detail dialogs, an in-memory basket and a demo reservation flow.
- These sample data and customer actions are frontend-only. No API persistence, payment processing or real reservation integration is claimed.
- Next focused implementation: Cafe Negar QR menu and drink customization/table-order prototype. Keep it independent and preserve its own warm café visual identity.
- Then implement distinct customer journeys for Ketabkhane, Pooshak and Roydadino in separate focused branches/PRs.
- Keep issue #2 open until its Figma hard acceptance requirements are actually verified. The user's design deferral allows Sprint 2 implementation to proceed; it does not authorize falsely marking Figma acceptance complete.

FIGMA FILES — USER-PROVIDED KEYS, NOT YET VERIFIED
- Chashni: p1okJQINw7XaEWQQyMy4TV
- Cafe Negar: jXA9ic3ahFlTrqxMU761C0
- Ketabkhane: fa3m5wQe1LXHtM4I5NyiPy
- Pooshak: gKseHyMiRuhn5mdkP9dwgd
- Roydadino: ljgFHtRhlMkL9juzUbJXuU
Do not touch duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos. No Figma metadata, screenshot, page inventory or edits were obtained because the Starter-plan call limit blocked access. Continue with existing designs and defer redesign, but never claim verification or modification without evidence.

LATER FIGMA REFINEMENT DIRECTIONS
- Chashni: photography-led restaurant editorial.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore.
- Cafe Negar: minimal, warm, menu-focused café.
- Roydadino: dynamic event discovery, date navigation and varied cards.
When access returns, make the five layouts genuinely different, vary hierarchy/header/grid/navigation/image treatment, preserve Persian RTL and editable layers, verify actual contents, then update all five Figma READMEs and app README links with canonical verified URLs and real coverage. Do not create duplicates.

WORKING AGREEMENT
- JavaScript ES modules only.
- Five independent Persian-first apps; no shared business UI/domain abstractions or recolored common template.
- Use focused branches and PRs.
- Use GitHub Actions for validation; verify every result against the exact current commit SHA.
- Automatic merging is authorized only when exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md and roadmap after meaningful milestones.
- Visual/manual acceptance of all five apps remains the user's responsibility during the later QA/polish stage.
- Always finish with a complete next-session prompt.
```

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state: main SHA, open PRs, issues, branches, Actions and exact-head checks. Do not rely on this snapshot without rechecking.
2. Read PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md, docs/ROADMAP.md and docs/ARCHITECTURE.md.
3. Inspect the latest merged repository state and all five app Figma READMEs.
4. Retry Figma metadata access first. The previous attempt on 2026-12-27 was blocked by the Figma MCP Starter-plan tool-call limit. Do not ask the user to resend keys or URLs.
5. Do not touch the older duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos.

LATEST VERIFIED GITHUB STATE (RECHECK)
- Main: c57741f24a505a6034d354c35e643dfa4d2cc1a1 (PR #13 squash merge).
- PR #13 merged: https://github.com/amirali4602/persian-web-suite/pull/13
- PR #13 head: f7bc3221256a37faf328dc1ed814170d79afa014; exact-head Actions run 52031181546 passed all seven jobs.
- PR #13 merge commit: c57741f24a505a6034d354c35e643dfa4d2cc1a1.
- Prior main CI run 52031018557 passed all seven jobs on exact previous main SHA 4c465ba3cdf7566540eaf61d96091631e93f7afb.
- New post-merge CI was queued on exact merge SHA c57741f24a505a6034d354c35e643dfa4d2cc1a1 at the last check; refresh it and verify all seven jobs before calling the merge commit CI-validated.
- No open PRs; issue #2 remains open; issue #1 is closed.
- PR #11 and #12 remain merged; refresh any further facts before relying on them.

FIGMA FILES — USER-PROVIDED KEYS, NOT YET VERIFIED
- Chashni: p1okJQINw7XaEWQQyMy4TV
- Cafe Negar: jXA9ic3ahFlTrqxMU761C0
- Ketabkhane: fa3m5wQe1LXHtM4I5NyiPy
- Pooshak: gKseHyMiRuhn5mdkP9dwgd
- Roydadino: ljgFHtRhlMkL9juzUbJXuU
Do not touch duplicate Chashni key u2lA8s02kzQ5Iyl4Kmbdos. The Figma MCP Starter-plan call limit blocked metadata access again on 2026-12-27. No metadata, page inventory, screenshot or edit was obtained. Do not claim inspection or redesign.

FIGMA DESIGN DIRECTIONS
- Chashni: photography-led restaurant editorial layout.
- Pooshak: bold fashion campaign and asymmetric grids.
- Ketabkhane: search/catalogue-first bookstore layout.
- Cafe Negar: minimal, warm, menu-focused café layout.
- Roydadino: dynamic event discovery, date navigation and varied event cards.
Make layouts genuinely distinct: vary header proportions, page hierarchy, grids, carousel counts, navigation and image treatments. Preserve Persian RTL, app identity and editable Figma layers.

WHEN FIGMA ACCESS RETURNS
1. Inspect metadata and screenshots for all five existing files.
2. Redesign each file; do not recolor a shared template or create duplicates.
3. Verify structural and visual results with Figma evidence.
4. Update all five Figma READMEs with verified canonical links, page inventories, actual coverage and gaps; link verified files from app READMEs.
5. Never claim edits without successful Figma evidence.

REMAINING SPRINT 1
- Finish the five Figma inspections and distinct redesigns.
- Review all hard acceptance criteria and engineering gaps.
- Close issue #2 only when every required gate passes.
- The user performs final visual/manual acceptance of all five apps together; do not perform it on their behalf.
- Start Sprint 2 customer journeys only after Sprint 1 is accepted.

WORKING AGREEMENT
- JavaScript ES modules only.
- Five independent Persian-first apps; no shared business UI/domain abstractions.
- Use focused branches and PRs.
- Use GitHub Actions for validation and verify checks against exact commit SHAs.
- Automatic merging is authorized only when latest exact-head CI passes, reviews are clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md after meaningful work.
- Always finish with a complete next-session prompt.
```
