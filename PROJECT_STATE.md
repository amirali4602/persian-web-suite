# Project State

## Repository
- Repository: https://github.com/amirali4602/persian-web-suite
- Default branch: `main`
- Last verified main SHA: `7f37b4b33f86a5c62c0b591ec24f98196bfb942b` (refresh before the next operation; this state update is being prepared on a documentation branch).
- GitHub Actions: CI run [52006851671](https://github.com/amirali4602/persian-web-suite/actions/runs/52006851671) passed for main SHA `7f37b4b33f86a5c62c0b591ec24f98196bfb942b`.

## Product scope
Five independent Persian-first JavaScript applications: چاشنی (restaurant), کافه‌نگار (café), کتاب‌خانه (bookstore), پوشاک (fashion), رویدادینو (events/ticketing). React + Vite frontends, Node.js + Express APIs, PostgreSQL + Prisma, OpenAPI, tests, Docker and GitHub Actions. No TypeScript and no shared business UI/domain abstractions.

## Figma requirement and current state
Each app must have a distinct editable Figma design file. The Figma integration is connected to the authenticated user's team. Five file-creation operations were issued for the five app identities. The returned data available to this session did not expose canonical file URLs or file keys, so do not mark Figma deliverables complete yet. Next session must locate/verify all five files in Figma, record their canonical URLs in each `apps/<app>/design/figma/README.md`, then build out each distinct design.

| App | Required file | Canonical URL |
|---|---|---|
| restaurant / چاشنی | Dedicated editable design | Pending verification |
| cafe / کافه‌نگار | Dedicated editable design | Pending verification |
| bookstore / کتاب‌خانه | Dedicated editable design | Pending verification |
| fashion / پوشاک | Dedicated editable design | Pending verification |
| events / رویدادینو | Dedicated editable design | Pending verification |

## Active documentation PR
- PR #3: https://github.com/amirali4602/persian-web-suite/pull/3
- Branch: `docs/continuation-prompt-and-figma-policy`
- Last verified PR head at creation: `4e76de4cd6e44f04a9d776eae7cbbc15771422cc` (refresh after any further edits).
- PR is open and unmerged. Do not merge without explicit user approval.

## Delivery state
- Sprint 0: In progress.
- Sprint 1: Not started; independent app runtime scaffolds remain unimplemented.
- No PR has been merged and no merge approval has been granted.
- Issues #1 and #2 track Sprint 0 and Sprint 1; refresh their live status.

## Mandatory assistant closeout requirement
**Every session/sprint MUST end with a ready-to-copy prompt for the next ChatGPT session.** This requirement is part of the project, not just chat etiquette. Update this file, `docs/CHATGPT_HANDOFF.md`, and `docs/SPRINT_STATUS.md` whenever state changes. The prompt must preserve exact verified SHAs, PR/branch state, CI evidence, Figma URLs/status, completed work, blockers, next tasks, and the no-merge-without-approval rule.

## Copy-paste prompt for the next session
```text
Continue development of Persian Web Suite:
https://github.com/amirali4602/persian-web-suite

First refresh live GitHub state; do not trust any SHA or status in this prompt until verified. Inspect current main SHA, recent commits, branches, open PRs, issues #1/#2, and GitHub Actions for the exact current commit and PR head SHAs. Confirm whether PR #3 actually exists. Read README.md, PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SPRINT_STATUS.md, CONTRIBUTING.md, relevant ADR/sprint docs, all five app READMEs and all five app Figma README files. Inspect the actual repository tree before deciding what is missing.

Project constraints:
- Five independent Persian-first apps: restaurant (چاشنی), cafe (کافه‌نگار), bookstore (کتاب‌خانه), fashion (پوشاک), events (رویدادینو). Read docs/PROJECT_CONTEXT.md for complete feature scope, per-app domains, distinct visual identities, Figma page checklists, RTL/accessibility details, architecture boundaries, sprint exit criteria and user workflow expectations.
- JavaScript only: React + Vite, Node.js + Express, PostgreSQL + Prisma, OpenAPI, tests, Docker, GitHub Actions. No TypeScript.
- Each app must have its own distinct editable Figma file and its actual URL recorded in apps/<app>/design/figma/README.md. Figma is connected; verify the five file-creation results and canonical URLs rather than creating duplicates blindly.
- Keep each app's business logic, UI, and visual identity independent.
- Work in a focused branch and PR; verify CI against the exact PR head SHA.
- Never merge without explicit user approval.
- At the end of this session, update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md, docs/SPRINT_STATUS.md and docs/PROJECT_CONTEXT.md as needed, and ALWAYS give the user a complete copy-paste prompt for the following session. Include all exact SHAs, PR/CI evidence, decisions, changed paths, tests, Figma links/status, blockers and next acceptance criteria. Never merge without explicit user approval.

Known baseline to verify: main was observed at 7f37b4b33f86a5c62c0b591ec24f98196bfb942b; CI push run 52006851671 passed for that SHA. Runtime app scaffolds remain unimplemented. Figma file URLs/keys remain unverified in repository docs. Continue by verifying Figma file links and closing Sprint 0 gaps, then begin Sprint 1 scaffolds. Do not assume any of these facts remain current.
```


## Complete persistent context
Read [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md) before implementation. It contains the detailed product requirements, app-by-app feature scope, technical stack and restrictions, RTL/accessibility requirements, independent architecture boundaries, domain model starting points, distinct visual directions, Figma page checklists, sprint exit criteria, user workflow preferences and next-session procedure.

The copy-paste prompt below is the required handoff. Always refresh its historical SHA/status values before acting, and update this prompt and this file at the end of every session.
