# Project State — Persian Web Suite

## Verified live snapshot (2026-12-27)
- Repository: https://github.com/amirali4602/persian-web-suite
- Main SHA: `33a28d2e58def9ebaf98213e81aad03b01d654c0`.
- PR #8 merged at `3ac82cec0bc285d6d5ca899e9c281dab97099e7f`; branch `docs/sprint-01-handoff-refresh-v2`; head `6edb3cf1049d2ad92324def6a2cc888e7771b201`.
- PR #9 merged at `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`; branch `feat/sprint-01-postgres-readiness-and-local-orchestration`; head `8bc55af8a5c73d40c4c9b363c2be65d81168dd63`; exact-head CI run `52022138141` passed all seven jobs.
- PR #10 merged at current main `33a28d2e58def9ebaf98213e81aad03b01d654c0`; branch `docs/sprint-01-live-state-and-figma-verification-blocker`; head `3547f8a36a5f62cd5a39a44f1d6641d02b455ebc`; exact-head CI run `52023716322` passed all seven jobs.
- Post-merge main CI run `52023956685` passed on exact main SHA `33a28d2e58def9ebaf98213e81aad03b01d654c0`.
- PR #11 open: https://github.com/amirali4602/persian-web-suite/pull/11; branch `test/sprint-01-readiness-failure-coverage`. Code/test head `231cd4b34886344483047bba7708fcf8877f5e86`; after Figma handoff updates, observed head `c2fb812f87b69621b841068ed71d6918746f0d15`. Run `52026263594` was pending on that observed head; subsequent docs commits may advance it. Refresh exact tip and CI before merge.
- PR #11 had mergeable=true, non-draft, zero reviews and zero review threads at last check. No merge has been performed.
- One open PR (#11); issue #1 closed; issue #2 open.
- Refresh the live branch tip and current Actions state before relying on any PR #11 SHA or run status.

## Sprint 1 engineering foundation
Completed and merged:
- Five independent React/Vite frontends and Express APIs, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose and five isolated schemas.
- Separate liveness and Prisma SELECT 1 readiness; readiness returns 503 when PostgreSQL is unavailable.
- Root `npm run dev` starts all ten services.
- Vitest/RTL frontend shell tests, API tests, PostgreSQL integration tests and five-app Playwright smoke tests.
- Root and per-app frontend/backend high-severity dependency audits.
- PR #9 exact-head run `52022138141` and PR #10 exact-head run `52023716322`: all seven jobs passed; post-merge main run `52023956685` passed.

## Engineering verification findings
- Each frontend currently has three shallow tests: RTL main, product identity and primary h1. No meaningful interaction or workflow coverage yet.
- Playwright has five app smoke cases validating Persian lang/RTL, visible main/h1, and API liveness. It does not test customer journeys, mobile viewports, keyboard accessibility or database readiness.
- Audit commands use `npm audit --audit-level=high`; runs passed, but the workflow does not publish an audit report/advisory count.
- CI starts PostgreSQL 16, waits for each app schema, runs real database readiness success tests, Prisma validation and all app audits.
- Compose initializes five schemas using `infrastructure/postgres/init.sql`; as normal, init SQL runs only for a newly initialized Postgres data volume.
- Playwright's webServer starts root `npm run dev`, which launches all five frontends and APIs; all five pairs are smoke-tested.
- No local Docker-capable runtime or local repository test run was performed in this session.
- Gap found: PostgreSQL readiness 503 failure behavior was implemented but not directly tested. PR #11 adds one DB-independent failure-path test per app, asserting liveness remains 200 and readiness is 503/not_ready/disconnected when Prisma query rejects. Confirm latest exact-head CI.

## Figma verification — blocker
- Figma identity/team verified: Full seat, admin role, Starter team plan.
- The available workspace-search tool is for Weave workflows, not ordinary Design files. File metadata and layer inspection require a known file key.
- No canonical URLs, file keys, project/folder URL, creation receipts or actual page inventories were available. Historical create-operation notes are not proof of file existence.
- No duplicate files were created.
- All five Figma READMEs now record this exact blocker and app-specific unverified design coverage. Canonical URLs/keys, editable existence and actual screens remain unverified.
- Required next action: obtain the five canonical Figma Design URLs or one Figma project/folder URL that identifies them. Then inspect real pages/layers and update the app READMEs with verified canonical references and actual present/missing findings.

## Remaining Sprint 1 acceptance
1. Verify five distinct editable Figma files and inspect actual pages/layers.
2. Record canonical URLs/keys and IA, journeys, desktop/mobile, design systems, RTL, accessibility and responsive coverage/gaps.
3. Verify and merge PR #11 only after latest exact-head CI passes and all review/merge conditions are met.
4. Keep visual/manual acceptance for late QA/polish; the user reviews all five apps together.
5. Close issue #2 only when all Sprint 1 acceptance gates genuinely pass.

## Working agreement
- JavaScript ES modules only; five independent Persian-first apps; no shared business UI/domain abstractions.
- Refresh GitHub state and read project docs before every session.
- Auto-merge only with passing CI on the latest exact PR head, clean review, no unresolved threads/material risks, GitHub mergeability/no conflicts, and non-draft/non-stale status.
- Never merge failing, stale, conflicted or unverified work.
- Visual/manual acceptance is reserved for late QA/polish.

## Mandatory next-session prompt
Copy the complete prompt below into the next ChatGPT session. It is also maintained in `docs/CHATGPT_HANDOFF.md`.

```text
Continue Persian Web Suite — finish Sprint 1 verification:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state before relying on any snapshot: main SHA, all open PRs, PR branch/head SHAs, checks/runs for exact heads, mergeability, reviews, unresolved threads, branches and issues #1/#2.
2. Read README.md, PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SPRINT_STATUS.md, docs/CONTRIBUTING.md, docs/decisions/0001-independent-apps-and-figma.md, all five app READMEs, and all five apps/<app>/design/figma/README.md files.
3. Inspect the latest repository tree and source before changing anything.
4. Re-fetch the live PR #11 branch tip and Actions; this prompt's SHA/run snapshot may be stale.

LAST VERIFIED SNAPSHOT (2026-12-27; recheck)
- main: 33a28d2e58def9ebaf98213e81aad03b01d654c0
- PR #8 merged: 3ac82cec0bc285d6d5ca899e9c281dab97099e7f; branch docs/sprint-01-handoff-refresh-v2; head 6edb3cf1049d2ad92324def6a2cc888e7771b201.
- PR #9 merged: e2ac0477b60dd6a04fc5627394f55e00b6aaab1d; branch feat/sprint-01-postgres-readiness-and-local-orchestration; head 8bc55af8a5c73d40c4c9b363c2be65d81168dd63; exact-head CI run 52022138141 passed all seven jobs.
- PR #10 merged: 33a28d2e58def9ebaf98213e81aad03b01d654c0; branch docs/sprint-01-live-state-and-figma-verification-blocker; head 3547f8a36a5f62cd5a39a44f1d6641d02b455ebc; exact-head CI run 52023716322 passed all seven jobs.
- Post-merge main CI run 52023956685 passed on exact main SHA 33a28d2e58def9ebaf98213e81aad03b01d654c0.
- PR #11 is open: https://github.com/amirali4602/persian-web-suite/pull/11
  - branch test/sprint-01-readiness-failure-coverage
  - code/test-only head was 231cd4b34886344483047bba7708fcf8877f5e86
  - after five Figma handoff note updates, branch head was c2fb812f87b69621b841068ed71d6918746f0d15
  - run 52026263594 was pending on c2fb812f87b69621b841068ed71d6918746f0d15 at last check; earlier run 52026201059 was in progress on the older code-only head. Documentation updates after that snapshot may have advanced the head again.
  - PR #11 was mergeable=true, non-draft, with zero reviews and zero review threads at last check. Do not merge until the latest exact head's CI passes and review/thread/mergeability checks are refreshed.
- Open PR count was one (#11); open issue #2 only. Issue #1 is closed.
- The PR #11 changes add five database-independent tests proving readiness returns HTTP 503 with not_ready/disconnected when the injected Prisma query fails, while liveness remains HTTP 200. It also appends exact Figma verification blockers to all five app Figma READMEs.
- Recheck branch head and run IDs before any merge.

PROJECT REQUIREMENTS
- Five independent Persian-first apps: restaurant چاشنی, café کافه‌نگار, bookstore کتاب‌خانه, fashion پوشاک, events رویدادینو.
- JavaScript ES modules only, no TypeScript. React + Vite, Node.js + Express, PostgreSQL + Prisma, REST/OpenAPI.
- Each app owns its own UI/domain, backend, schema, tests, docs, visual identity and separate editable Figma file. No shared business UI/domain abstractions or recolored common template.
- Persian RTL, accessibility, keyboard use and responsive desktop/mobile behavior are mandatory.
- Visual/manual acceptance is reserved for the late QA/polish sprint; the user reviews all five apps together. Do not block early implementation on visual acceptance.

ENGINEERING FOUNDATION ALREADY MERGED
- Five independent frontends/APIs, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose with five isolated schemas.
- Separate liveness at /api/health and real Prisma SELECT 1 readiness at /api/health/ready (503 when unavailable).
- Root npm run dev starts all ten frontend/API processes.
- Vitest + React Testing Library, API tests, PostgreSQL integration tests, five-app Playwright smoke tests.
- npm audit --audit-level=high for root tooling, each app frontend and backend; Prisma transitive findings were remediated.
- PR #9 CI verified Docker PostgreSQL startup/schema initialization and success-path database readiness for all five apps; Playwright started the root orchestration and smoke-tested all five frontend/API pairs.

ENGINEERING REVIEW FINDINGS
- Frontend tests are currently only three shallow assertions per app: RTL main, product identity, and h1 presence. They are shell-level tests, not component/interaction coverage.
- Playwright currently has five smoke cases checking lang=fa, dir=rtl, visible main/h1 and each API liveness endpoint. It does not cover customer journeys, mobile viewport, keyboard/accessibility, or database readiness. Treat as foundation smoke coverage, not comprehensive E2E.
- npm audit commands passed on PR #9 and PR #10 exact-head CI, but the workflow does not preserve a machine-readable audit report or enumerate advisory counts in the reviewed output.
- Compose uses postgres:16-alpine, a healthcheck, a named volume and init.sql to create restaurant, cafe, bookstore, fashion and events schemas. CI exercised this per-app. Init SQL runs only on first initialization of a fresh volume, per normal Postgres image behavior.
- Root orchestration spawns all five API and frontend processes; Playwright's webServer invokes it and tests all ten endpoints/pages. No local Docker runtime or local repository execution was performed in this session.
- A concrete readiness failure-path test gap was found and five tests were added in PR #11. Review the current diff and CI to confirm all pass.

FIGMA — REMAINING HARD ACCEPTANCE BLOCKER
- Figma identity is authenticated; account has Full seat and admin role on the Starter team plan.
- The connected Figma workspace-search tool searches Weave workflows only; it is not a Figma Design file search/list endpoint. File-level metadata/layer inspection requires a known file key.
- No canonical file URLs, file keys, project/folder URL, creation receipts, or actual page inventories were available. Old notes that creation calls were issued do not prove file existence. No duplicates were created.
- The five apps/APP/design/figma/README.md files explicitly record the verification attempt and app-specific unverified coverage.
- Ask the user for the five canonical editable Figma file URLs, or one project/folder URL that identifies them. Do not invent file keys/URLs or create replacements.
- Once real URLs are provided: create one Figma session, verify file keys and editable access, inspect page inventories and actual layers/screens, then review IA, user journeys, desktop/mobile, app-specific design system, RTL, responsive states, accessibility and operations surfaces. Record precise present/missing findings and verified canonical links in each Figma README and app README. File existence alone is not design completion.

REMAINING SPRINT 1 ACCEPTANCE
1. Verify and inspect five separate editable Figma files using actual user-supplied URLs/project link.
2. Record canonical URLs/keys and actual screen/page coverage and gaps for all five.
3. Confirm PR #11 readiness failure tests and exact-head CI. Merge only if latest head passes and all merge criteria hold.
4. Consider expanding frontend/Playwright tests only where concrete, scoped acceptance requirements justify it; do not inflate tests without product flows.
5. Revalidate Docker Compose, simultaneous startup, PostgreSQL readiness and 503 behavior through CI or Docker-capable runtime; state exactly what was actually tested.
6. Close issue #2 only when all Sprint 1 criteria, especially five verified Figma files and actual design coverage, pass.
7. Keep visual/manual acceptance for late QA/polish.

WORKFLOW / MERGING
- Automatic PR merging is authorized only when latest exact PR head CI passes, code review is clean, no unresolved threads/material risks remain, GitHub confirms mergeability/no conflicts, and PR is not draft or stale.
- Never merge failing, stale, conflicted, draft or unverified PRs. Verify exact head SHA and run IDs immediately before merge.
- Use focused branches and PRs. Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md after meaningful work. Update PROJECT_CONTEXT.md when persistent project context changes.

MANDATORY SESSION CLOSEOUT
Update and commit PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md. Keep the same complete next-session prompt in PROJECT_STATE.md and docs/CHATGPT_HANDOFF.md. Record exact main SHA, branch/PR/head SHA, Actions run IDs and results, changed files, tests actually performed, all five Figma URLs/keys or exact blockers, remaining Sprint 1 acceptance and outstanding issues. End with a complete ready-to-copy next-session prompt in the final response.
```
