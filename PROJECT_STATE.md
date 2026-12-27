# Project State — Persian Web Suite

Repository: https://github.com/amirali4602/persian-web-suite

## Verified live snapshot — 2026-12-27 (refreshed after PR #13)

- Main: `c57741f24a505a6034d354c35e643dfa4d2cc1a1` (PR #13 squash merge).
- PR #13 merged from exact head `f7bc3221256a37faf328dc1ed814170d79afa014`; exact-head CI run [52031181546](https://github.com/amirali4602/persian-web-suite/actions/runs/52031181546) passed all seven jobs.
- Previous main CI run [52031018557](https://github.com/amirali4602/persian-web-suite/actions/runs/52031018557) passed all seven jobs on previous main SHA `4c465ba3cdf7566540eaf61d96091631e93f7afb`.
- New post-merge main CI is queued on exact merge SHA `c57741f24a505a6034d354c35e643dfa4d2cc1a1`; do not call this merge SHA CI-validated until all seven jobs pass.
- No open PRs. Issue #2 remains open; issue #1 is closed.
- Figma metadata retry was blocked again by the Starter-plan MCP call limit; no screenshots, metadata or edits were obtained.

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

## Remaining Sprint 1 acceptance

1. Complete the five-file Figma inspection and distinct redesign above.
2. Update all five Figma READMEs with verified canonical references and actual design coverage.
3. Review remaining Sprint 1 acceptance criteria and engineering gaps against current source/CI.
4. Close issue #2 only after all hard acceptance requirements pass.
5. Sprint 2 customer journeys start only after Sprint 1 is accepted.
6. Visual/manual acceptance of the five apps is reserved for the user; do not perform it on the user's behalf.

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
