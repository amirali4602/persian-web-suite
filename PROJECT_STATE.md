# Project State — Persian Web Suite

## Verified live snapshot (2026-12-27)
- Repository: https://github.com/amirali4602/persian-web-suite
- Main SHA: `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`.
- PR #8 merged at `3ac82cec0bc285d6d5ca899e9c281dab97099e7f`.
- PR #9 merged at `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`; merge commit equals current main.
- PR #9 branch: `feat/sprint-01-postgres-readiness-and-local-orchestration`.
- PR #9 exact head: `8bc55af8a5c73d40c4c9b363c2be65d81168dd63`.
- PR #9 exact-head Actions run [52022138141](https://github.com/amirali4602/persian-web-suite/actions/runs/52022138141): all seven jobs succeeded on the exact head (five app checks, repository metadata, Playwright smoke tests).
- Post-merge main Actions run [52022386662](https://github.com/amirali4602/persian-web-suite/actions/runs/52022386662): success on exact main SHA `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`.
- No open PRs were returned by GitHub at verification.
- Issue #1 Sprint 0 is closed/completed. Issue #2 Sprint 1 remains open.
- PR #9 review list and inline review comments were empty at verification; no unresolved review threads were returned.
- Recheck all of the above at the start of the next session.

## Current sprint state
Sprint 1 engineering foundation is implemented and CI-validated. The remaining hard acceptance gate is verifying five separate editable Figma files and their actual contents. Do not mark Sprint 1 complete or close issue #2 until that gate passes.

### Completed in merged PR #9
- Real Prisma-backed PostgreSQL readiness using `SELECT 1` for all five APIs; liveness remains separate.
- `/api/health/ready` returns 503 when PostgreSQL is unavailable.
- PostgreSQL 16 Docker Compose and five isolated schemas.
- Root `npm run dev` orchestration for all ten frontend/API services.
- Vitest + React Testing Library, API tests, PostgreSQL integration tests and Playwright smoke tests across all five apps.
- Dependency audit checks and compatible Prisma transitive dependency remediation.
- Updated OpenAPI specs, quickstarts and engineering docs.

### Verified PR #9 CI jobs
All seven jobs succeeded on `8bc55af8a5c73d40c4c9b363c2be65d81168dd63` in run `52022138141`:
1. Repository structure and metadata
2. restaurant frontend, API and Prisma checks
3. cafe frontend, API and Prisma checks
4. bookstore frontend, API and Prisma checks
5. fashion frontend, API and Prisma checks
6. events frontend, API and Prisma checks
7. Playwright smoke tests

Post-merge run `52022386662` succeeded on main `e2ac0477b60dd6a04fc5627394f55e00b6aaab1d`.

## Figma verification status — blocker
The connected Figma identity was verified, and its team plan is available. However, the Figma tools exposed in this session do not include a workspace file search/list operation. File inspection tools require a known file key. No canonical URLs, keys, creation receipts, or actual page inventories could be recovered. Historical README statements that creation operations were issued are not proof that the files exist. No duplicate files were created.

For each app (restaurant, cafe, bookstore, fashion, events):
- Canonical URL: pending verification.
- File key: pending verification.
- Editable file existence: unverified.
- Page inventory and actual design coverage: unverified.
- Required next action: locate via Figma workspace UI or obtain canonical file/project URLs from the user; then inspect each file's actual contents before updating its handoff.

Do not invent a URL/key, infer a key from a name, or create a replacement file until existing files have been checked. The connected integration can inspect a file once its key is known, but cannot discover files in the workspace in this session.

## Remaining Sprint 1 work
1. Verify five distinct editable Figma files and inspect their page/layer contents against each app's Figma checklist.
2. Record verified canonical URLs and file keys in all five Figma READMEs; link verified files from the app READMEs.
3. Review current frontend test coverage, Playwright smoke tests and dependency audit evidence; identify concrete gaps, not speculative work.
4. Revalidate Docker Compose, ten-process orchestration and PostgreSQL readiness/failure behavior where a Docker-capable runtime is available. PR #9 CI has already exercised these paths.
5. Update Sprint 1 acceptance criteria and close issue #2 only when the Figma gate and all other criteria pass.
6. Defer visual/manual acceptance to late QA/polish; the user will review all five apps together.

## Working agreement
- JavaScript ES modules only; React + Vite, Node.js + Express, PostgreSQL + Prisma.
- Five independent Persian-first apps with separate domain logic, schemas, tests, docs and design systems; no shared business UI/domain abstractions.
- Verify current GitHub state and read project docs before every session.
- Automatic merge is authorized only when latest exact PR head CI passes, review is clean, no unresolved threads/material risks exist, GitHub confirms mergeability/no conflicts, and PR is not draft or stale. Never merge unverified or failing work.
- Visual/manual acceptance is reserved for late QA/polish.

## Mandatory next-session prompt
Copy the complete prompt below into the next ChatGPT session. It is also maintained in `docs/CHATGPT_HANDOFF.md`.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

MANDATORY FIRST ACTIONS
1. Refresh live GitHub state; never rely on the snapshot below without rechecking main, recent commits, branches, open/closed PRs, issues #1/#2, and Actions.
2. Read README.md, PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SPRINT_STATUS.md, docs/CONTRIBUTING.md, docs/decisions/0001-independent-apps-and-figma.md, all five app READMEs, and all five apps/<app>/design/figma/README.md files.
3. Inspect the repository tree and the latest main contents before changing anything.
4. Continue from the latest merged main, not from stale historical hashes or branches.

LAST VERIFIED SNAPSHOT (2026-12-27; re-verify)
- main SHA: e2ac0477b60dd6a04fc5627394f55e00b6aaab1d
- PR #8 merged at 3ac82cec0bc285d6d5ca899e9c281dab97099e7f.
- PR #9 merged at e2ac0477b60dd6a04fc5627394f55e00b6aaab1d; branch feat/sprint-01-postgres-readiness-and-local-orchestration; exact PR head 8bc55af8a5c73d40c4c9b363c2be65d81168dd63.
- PR #9 exact-head Actions run 52022138141 passed all seven jobs on 8bc55af8a5c73d40c4c9b363c2be65d81168dd63: repository metadata, restaurant, cafe, bookstore, fashion, events, and Playwright smoke tests.
- Post-merge main Actions run 52022386662 succeeded on exact main SHA e2ac0477b60dd6a04fc5627394f55e00b6aaab1d.
- No open PRs were reported at verification.
- Issue #1 (Sprint 0) is closed/completed. Issue #2 (Sprint 1) remains open; its current checklist says the engineering foundation is complete and Figma is the remaining hard acceptance gate.
- PR #9 review list and inline review comments were empty at verification. Recheck all review threads and merge metadata for any new PRs.

PROJECT REQUIREMENTS
- Five independent Persian-first apps: restaurant چاشنی, café کافه‌نگار, bookstore کتاب‌خانه, fashion پوشاک, events رویدادینو.
- JavaScript ES modules only; no TypeScript. React + Vite; Node.js + Express; PostgreSQL + Prisma; REST/OpenAPI.
- Each app owns its frontend, API/domain logic, Prisma schema, tests, documentation, visual identity and its own editable Figma file. No shared business UI/domain abstractions.
- RTL, accessibility, keyboard use and responsive behavior are mandatory.
- Visual/manual acceptance is reserved for the late QA/polish sprint; the user reviews all five applications together. Do not block early implementation on visual acceptance.

COMPLETED SPRINT 1 ENGINEERING FOUNDATION
- Five independent frontend/backend foundations, app-specific READMEs, OpenAPI descriptions, environment examples and Prisma schemas.
- PostgreSQL 16 Docker Compose with five isolated schemas.
- Liveness at /api/health and real Prisma SELECT 1 readiness at /api/health/ready (503 when DB unavailable).
- Root npm run dev starts all ten frontend/API processes.
- Vitest + React Testing Library, API tests, PostgreSQL integration tests, and Playwright smoke tests for all five.
- Dependency audit checks and compatible Prisma transitive dependency remediation.
- Do not repeat this work without evidence of a regression.

FIGMA — ONLY KNOWN SPRINT 1 ACCEPTANCE BLOCKER
- Figma connection is authenticated and returns the account's team plan, but the available connected Figma tools in this session expose no workspace file search/list operation.
- Tools can inspect/edit a file only after a real fileKey is known. No verified file keys, canonical URLs, creation receipts, or actual page inventories were retrievable in this session.
- Five prior creation operations are mentioned in old repository notes, but those notes do not prove that five files exist. Do not infer URLs/keys and do not create duplicates.
- The five apps/<app>/design/figma/README.md files must keep canonical URLs/keys explicitly pending until verified.
- Ask the user for the five canonical file URLs or a Figma project/folder URL that can be used to identify them if no workspace-search capability becomes available. A URL must be verified by opening metadata and inspecting actual page/layer contents, not by its title alone.
- Once keys are available, create a Figma session and inspect each file's page inventory and key-flow contents. Record exact canonical URL and key in the matching app Figma README and link from that app README. Report what is present/missing; do not claim design completion based only on file existence.

REMAINING SPRINT 1 ACCEPTANCE
1. Verify five distinct editable Figma files and actual contents; record canonical URLs/keys and missing design requirements.
2. Review frontend test coverage, Playwright smoke journeys and dependency audit evidence from the current source/CI. Do not assume the previous green run proves future commits.
3. Verify Docker Compose, simultaneous ten-process orchestration, real PostgreSQL readiness and 503 failure behavior where a Docker-capable runtime is available; CI already exercised these paths on PR #9.
4. Fix any concrete defects found and update acceptance evidence.
5. Keep visual/manual acceptance for late QA/polish.
6. Close issue #2 only when all Sprint 1 acceptance criteria, including five verified Figma files, are genuinely satisfied.

WORKFLOW / MERGING
- User authorizes automatic PR merging only when the latest exact PR head has passing GitHub Actions, code review is clean, no unresolved review threads/material risks remain, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale.
- Never merge failing, stale, conflicted, draft, or unverified PRs. Verify exact head SHA and run IDs immediately before merge.
- Use focused branches and PRs. Keep handoff docs current.

MANDATORY SESSION CLOSEOUT
Update and commit PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md after meaningful work; update docs/PROJECT_CONTEXT.md when project decisions or persistent context change. Record exact main SHA, branch/PR/head SHA, Actions run IDs and results, changed paths, tests actually performed, all five Figma URLs/keys or exact blockers, open issues, remaining acceptance items, and the next-session prompt. Every session must end with a complete ready-to-copy prompt for the following session in both PROJECT_STATE.md and docs/CHATGPT_HANDOFF.md and in the final response.
```
