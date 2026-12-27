# Project State — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

## Verified live snapshot — 2026-12-27 (refreshed after PR #19)

- Main: `2679cb02b74f7046acdf074bbd9d6473b804d667` (PR #19 squash merge).
- PR #14 exact head `cfd6df47c6e9d21ab42917884b4ceee97c5099d4`; exact-head CI 52081320448 passed all seven jobs; merge commit `218c19de740d90eeac28b5732371343df106ccdf`.
- PR #15 exact head `7458ff8582695de214a08e851b66065db8b54f4a`; exact-head CI 52113841395 passed all seven jobs; merge commit `6d53969960b1664a7e462e7d0c3c93e9a7e46877`.
- PR #18 exact head `4f1120c81663d993763c8968c8492e6069c3cac5`; exact-head CI 52114850755 passed all seven jobs; merge commit `4395dfab82b0da250e68c2e5123f0316e6d62a6c`.
- PR #17 exact head `9ebe6d7102d8eee063babfb02feb0d575caf9e9e`; exact-head CI 52114918609 passed all seven jobs; merge commit `349782ed141f7af9930ca3fc301e9f4d2edb2dd5`.
- PR #16 exact head `e2e3f34140b94d4e366f753232c04af7dbf47ff5`; exact-head CI 52115475408 passed all seven jobs; merge commit `274832f753bf0464b2d8c83ae447d75c6d9dda1b`.
- PR #19 exact head `66f374356fabd85c02aeb748b5ccedd508131dd2`; exact-head CI 52115929168 passed all seven jobs; merge commit `2679cb02b74f7046acdf074bbd9d6473b804d667`.
- Post-PR16 main CI 52115846509 passed all seven jobs on merge SHA `274832f753bf0464b2d8c83ae447d75c6d9dda1b`.
- Latest main CI [52116231440](https://github.com/amirali4602/persian-web-suite/actions/runs/52116231440) passed all seven jobs on exact main SHA `2679cb02b74f7046acdf074bbd9d6473b804d667`.
- PR #13 merged at `c57741f24a505a6034d354c35e643dfa4d2cc1a1`; exact-head run 52031181546 passed all seven jobs. PR #14 and #15 post-merge main runs 52113238864 and 52114039980 passed all seven jobs; PR #17 post-merge main run 52115327285 passed all seven jobs.
- No open PRs at the last live check. Issue #2 remains open; issue #1 is closed. Refresh current PRs/issues next session.
- Figma metadata retry was blocked by the Starter-plan MCP call limit. The user explicitly instructed continuing with existing designs and changing/refining them later. No Figma inspection or edits are claimed.

## Historical snapshot

The previous snapshot below is retained as historical context only; use the refreshed live snapshot above.

- Current main: `4c465ba3cdf7566540eaf61d96091631e93f7afb` (PR #12 merge commit).
- PR #11 merged at `c3db807ef46654b2baefa7fcc77c4237e60283fc`; exact head `fbca6b9a0cab6c8c0f63feabe8f21bf30bb6c202`; exact-head CI run [52026414056](https://github.com/amirali4602/persian-web-suite/actions/runs/52026414056) passed all seven jobs.
- PR #12 [merged](https://github.com/amirali4602/persian-web-suite/pull/12) at `4c465ba3cdf7566540eaf61d96091631e93f7afb); exact head `5a7d2fa2d6c57fb0f53e3817095f2fe781b696c1`; exact-head CI run [52030690615](https://github.com/amirali4602/persian-web-suite/actions/runs/52030690615) passed all seven jobs.
- Post-merge main CI run [52031018557](https://github.com/amirali4602/persian-web-suite/actions/runs/52031018557) is running on exact main SHA `4c465ba3cdf7566540eaf61d96091631e93f7afb`; six app/Playwright jobs were still in progress at last check.
- Open PRs: none. Issue #1 is closed; issue [#2 Sprint 1](https://github.com/amirali4602/persian-web-suite/issues/2) remains open.
- Refresh live state and exact-head checks at the start of the next session.

## Sprint 1 engineering foundation

Completed and merged:
- Five independent React/Vite frontends and Express APIs, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose with five isolated schemas.
- Separate liveness and Prisma `SELECT 1` readiness; readiness returns HTTP 503 when PostgreSQL is unavailable.
- Root `npm run dev` starts all ten services.
- Vitest/RTL frontend shell tests, API tests, PostgreSQL integration tests and five-app Playwright smoke tests.
- Root and per-app frontend/backend high-severity dependency audits.
- PR #11 adds one DB-independent readiness failure-path test per app: liveness remains HTTP 200 while readiness returns HTTP 503 with `not_ready` / `disconnected`.
- Exact-head PR #11 CI and post-merge main CI both passed all seven jobs.

## Engineering verification findings and remaining gaps

- Each frontend currently has three shallow shell tests: RTL main, product identity and primary h1. No meaningful customer interaction/workflow coverage yet.
- Playwright has five smoke cases validating Persian lang/RTL, visible main/h1, and API liveness. It does not test customer journeys, mobile viewports, keyboard accessibility or full readiness behavior.
- Audit commands use `npm audit --audit-level=high`; passing runs are verified, but the workflow does not preserve a machine-readable audit report/advisory count.
- CI starts PostgreSQL 16, waits for each app schema, runs real database readiness success tests, Prisma validation and app audits.
- Compose initializes five schemas using `infrastructure/postgres/init.sql`; init SQL runs only for a newly initialized Postgres data volume.
- No local Docker-capable runtime or local repository test run was performed in this session.

## Figma verification — blocked by Starter-plan tool-call limit

The user supplied the known existing Figma file keys below. These are recorded as user-provided identifiers, not as independently re-verified metadata. A Figma session was created, but the first metadata read was rejected with the Figma MCP Starter-plan tool-call-limit message. No metadata, page inventory, screenshot or edit could be obtained in this session. No design changes are claimed, and no files were created.

| App | Known file key | Canonical URL | Metadata / screenshots |
|---|---|---|---|
| Chashni | `p1okJQINw7XaEWQQyMy4TV` | Pending verification | Blocked by tool-call limit |
| Cafe Negar | `jXA9ic3ahFlTrqxMU761C0` | Pending verification | Blocked by tool-call limit |
| Ketabkhane | `fa3m5wQe1LXHtM4I5NyiPy` | Pending verification | Blocked by tool-call limit |
| Pooshak | `gKseHyMiRuhn5mdkP9dwgd` | Pending verification | Blocked by tool-call limit |
| Roydadino | `ljgFHtRhlMkL9juzUbJXuU` | Pending verification | Blocked by tool-call limit |

Do not touch the older duplicate Chashni file `u2lA8s02kzQ5Iyl4Kmbdos`.

### Required Figma work when access is available

1. Retry Figma metadata access for all five supplied keys; inspect actual pages, frames, layers and screenshots.
2. Redesign each existing file so its layout is genuinely distinct, not a recolored common template:
   - Chashni: photography-led restaurant editorial layout.
   - Pooshak: bold fashion campaign and asymmetric grids.
   - Ketabkhane: search/catalogue-first bookstore layout.
   - Cafe Negar: minimal, warm, menu-focused café layout.
   - Roydadino: dynamic event discovery, date navigation and varied event cards.
3. Vary header proportions, page hierarchy, grids, carousel counts, navigation and image treatments.
4. Preserve Persian RTL, app identity and editable Figma layers.
5. Verify the resulting changes. Record canonical links, file keys, page inventories, screenshots/verification evidence and remaining gaps in each app's Figma README and link verified files from app READMEs.
6. Do not claim any file was inspected or edited until a successful tool result confirms it.

## Sprint 2 progress

- Sprint 2 is in progress by explicit user direction to continue using the existing five designs and defer major Figma changes until later.
- PR #15 delivered Chashni's first interactive customer-facing frontend slice: restaurant search, category filters, restaurant/menu dialogs, in-memory basket quantity controls and a demo reservation form.
- Five Chashni interaction tests were added. Exact-head PR CI run 52113841395 passed all seven jobs, including the restaurant frontend/API/Prisma job and five-app Playwright smoke tests.
- The current Chashni sample data, basket and reservation are frontend-only prototypes. API persistence, payment and real reservation integration remain future work.
- PR #17 adds Cafe Negar QR-table identification, searchable/filterable menu, drink customization (size/milk/sweetness/extras), live pricing, in-memory table basket and demo barista confirmation. Five interaction tests passed in exact-head run 52114918609.
- PR #18 stabilizes root multi-app startup by using backend `start` scripts instead of watch-mode `dev` scripts; exact-head run 52114850755 and post-merge main run 52115327285 passed all seven jobs.
- PR #19 adds Ketabkhane's title/author/publisher/subject search, genre filters, sorting, book details, wishlist, in-memory basket and demo checkout. Seven interaction tests passed in exact-head run 52115929168.
- All three customer journeys remain frontend-only prototypes; no API persistence, live reservation/POS integration, inventory reservation, payment or shipping is claimed.
- Next focused customer journey: Pooshak fashion collections and product variants, then Roydadino event discovery and ticket selection in independent branches/PRs.

## Remaining Sprint 1 acceptance

1. Keep issue #2 open until the five existing Figma files, canonical URLs and actual design contents are verified.
2. The user has authorized Sprint 2 implementation to proceed using the current designs; major redesign/refinement is deferred to a later design/QA phase.
3. When Figma access returns, inspect all five files, perform the distinct redesigns, update the five Figma READMEs and app README links with verified evidence.
4. Close issue #2 only after all Figma hard acceptance requirements pass.
5. Visual/manual acceptance of all five applications remains reserved for the user during the later QA/polish stage.

## Working agreement

- JavaScript ES modules only; five independent Persian-first apps; no shared business UI/domain abstractions or recolored common template.
- Refresh live GitHub state and read project docs before every session.
- Use focused branches and PRs.
- Automatic merging is authorized only when exact-head CI passes, reviews are clean, there are no unresolved threads/material risks, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Never merge failing, stale, conflicted, draft or unverified work.
- Visual/manual acceptance is reserved for the user.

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
- Main: 349782ed141f7af9930ca3fc301e9f4d2edb2dd5 (PR #17 squash merge).
- PR #14 merged: exact head cfd6df47c6e9d21ab42917884b4ceee97c5099d4; exact-head run 52081320448 passed all seven jobs; merge commit 218c19de740d90eeac28b5732371343df106ccdf.
- PR #15 merged: exact head 7458ff8582695de214a08e851b66065db8b54f4a; exact-head run 52113841395 passed all seven jobs; merge commit 6d53969960b1664a7e462e7d0c3c93e9a7e46877.
- PR #18 merged: exact head 4f1120c81663d993763c8968c8492e6069c3cac5; exact-head run 52114850755 passed all seven jobs; merge commit 4395dfab82b0da250e68c2e5123f0316e6d62a6c.
- PR #17 merged: exact head 9ebe6d7102d8eee063babfb02feb0d575caf9e9e; exact-head run 52114918609 passed all seven jobs; merge commit 349782ed141f7af9930ca3fc301e9f4d2edb2dd5.
- PR #13 merged at c57741f24a505a6034d354c35e643dfa4d2cc1a1; exact-head run 52031181546 passed all seven jobs.
- PR #14 post-merge main CI run 52113238864 passed all seven jobs on 218c19de740d90eeac28b5732371343df106ccdf.
- Main CI run 52114039980 passed all seven jobs on 6d53969960b1664a7e462e7d0c3c93e9a7e46877.
- Post-PR18 main CI run 52115112029 was cancelled when PR #17 was merged and triggered a newer main workflow.
- Latest post-merge main CI run 52115327285 was queued on exact main SHA 349782ed141f7af9930ca3fc301e9f4d2edb2dd5; refresh and verify all seven jobs.
- Issue #2 remains open; issue #1 is closed. Refresh all open PRs and issues before new work.

CURRENT SPRINT
- Sprint 1 engineering foundation is complete. Figma redesign/verification remains open and deferred by the user's explicit instruction: continue using the five existing designs now and change/refine them later.
- Sprint 2 is in progress. PR #15 delivered Chashni's first customer-facing frontend slice; PR #17 delivered Cafe Negar's QR menu and customization prototype.
- Chashni: restaurant search, category filters, restaurant/menu dialogs, in-memory basket and demo reservation.
- Cafe Negar: table identification from ?table=07, menu search/category filters, drink size/milk/sweetness/extras customization, live price calculation, table basket and demo barista-order confirmation.
- Both apps are frontend-only prototypes. Sample data, baskets and reservations/orders are not persisted; no payment, live reservation, QR generation or POS integration is claimed.
- PR #18 changed the root orchestrator to launch APIs with stable start scripts (frontends retain dev scripts) to avoid Node --watch restart races. Its exact-head CI and five-app Playwright tests passed all seven jobs.
- Next focused implementation: Ketabkhane search/catalogue-first bookstore journey, followed by Pooshak and Roydadino in separate focused branches/PRs.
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

Copy the complete prompt below into the next ChatGPT session.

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
