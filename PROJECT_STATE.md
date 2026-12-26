# Project State

## Verified GitHub snapshot
- Repository: https://github.com/amirali4602/persian-web-suite
- Default branch: `main`
- Verified main SHA: `7f37b4b33f86a5c62c0b591ec24f98196bfb942b`
- Main CI: run [52006851671](https://github.com/amirali4602/persian-web-suite/actions/runs/52006851671) — success on that exact SHA.
- Active PR #3: [docs: persist continuation prompt and Figma workflow](https://github.com/amirali4602/persian-web-suite/pull/3)
- PR branch: `docs/continuation-prompt-and-figma-policy`
- Latest verified PR head: `d69b1660c430344ec5f7f34ef59ecc35f2bd7078`
- PR CI: run [52011731225](https://github.com/amirali4602/persian-web-suite/actions/runs/52011731225) — success on exact PR head `d69b1660c430344ec5f7f34ef59ecc35f2bd7078`.
- Earlier PR CI run [52011411488](https://github.com/amirali4602/persian-web-suite/actions/runs/52011411488) failed because the repository test expected the old Figma handoff wording. The assertion was corrected in `test/repository.test.js`; run 52011731225 passed all steps.
- PR #3 is open and unmerged. The user has NOT approved merging. Do not merge.
- Issues [#1 Sprint 0](https://github.com/amirali4602/persian-web-suite/issues/1) and [#2 Sprint 1](https://github.com/amirali4602/persian-web-suite/issues/2) are open.
- Only branches observed: `main` and `docs/continuation-prompt-and-figma-policy`.

## Product and architecture
Five independent Persian-first JavaScript apps: چاشنی (restaurant), کافه‌نگار (café), کتاب‌خانه (bookstore), پوشاک (fashion), رویدادینو (events/ticketing). React + Vite frontend, Node.js 22+ + Express backend, PostgreSQL + Prisma, REST/OpenAPI, JWT/password hashing, Vitest/RTL, Node test runner/Supertest, Playwright, ESLint/Prettier, Docker Compose and GitHub Actions. JavaScript ES modules only; no TypeScript. Each app owns its UI, backend/domain, Prisma schema, tests, styles, docs and Figma file. No shared business UI/domain abstractions. Persian RTL, accessibility and responsive behavior are core requirements. Read `docs/PROJECT_CONTEXT.md` for complete scope and per-app details.

## Current implementation state
- Main tree has the root README/package/CI/validation/test, documentation, five app READMEs and five Figma handoff READMEs.
- No `frontend/`, `backend/`, runtime app scaffolds or app Prisma schemas exist yet in the verified main tree.
- The PR branch adds durable context, Figma policy and mandatory next-session prompt requirements.
- The PR branch updates `test/repository.test.js` so it accepts the current explicit Figma verification-pending status. CI is green on the exact head.
- Sprint 0 is not yet closed; Sprint 1 has not started.

## Figma status
Figma `whoami` confirms the authenticated account and the team `Amirali Mhdypr's team` are connected, with Full seat/admin access. Prior file-creation operations were reported for five app identities, but canonical URLs/keys are still not verified. The available Weave workspace search reports that the Figma account is not linked to Weave; this does not establish whether files exist. Do not create duplicates blindly. Verify files using a supported Figma file/workspace listing/search capability or ask the user to reconnect the required integration if necessary. Record each real URL/key in its app's `design/figma/README.md`.

| App | Figma file |
|---|---|
| restaurant / چاشنی | Pending canonical URL/key verification |
| cafe / کافه‌نگار | Pending canonical URL/key verification |
| bookstore / کتاب‌خانه | Pending canonical URL/key verification |
| fashion / پوشاک | Pending canonical URL/key verification |
| events / رویدادینو | Pending canonical URL/key verification |

## Next action / approval gate
PR #3 is documentation-only and its latest CI run is green. Ask the user for explicit approval to merge PR #3 before merging. The word “continue” is not merge approval. Once approved and merged, refresh main SHA and CI, then begin Sprint 1 on a new branch from the updated main. Do not close issues #1/#2 until their acceptance criteria are actually met.

## Mandatory continuation prompt
Copy the following prompt into the next ChatGPT session. Refresh all facts before acting.

```text
Continue Persian Web Suite development:
https://github.com/amirali4602/persian-web-suite

First refresh live GitHub state; never trust historical hashes/statuses without checking. Verify main SHA, recent commits, branches, open PRs, issues #1 and #2, and Actions for the exact main SHA and every active PR head. Read README.md, PROJECT_STATE.md, docs/PROJECT_CONTEXT.md, docs/CHATGPT_HANDOFF.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SPRINT_STATUS.md, docs/CONTRIBUTING.md, the ADRs, all five app READMEs and all five app Figma READMEs. Inspect the repository tree before implementation.

Current verified snapshot to re-check:
- main: 7f37b4b33f86a5c62c0b591ec24f98196bfb942b; CI run 52006851671 passed on this exact SHA.
- PR #3: https://github.com/amirali4602/persian-web-suite/pull/3
- PR branch: docs/continuation-prompt-and-figma-policy
- PR head: d69b1660c430344ec5f7f34ef59ecc35f2bd7078
- PR CI run 52011731225 passed on that exact head. Earlier run 52011411488 failed due a stale Figma handoff test assertion; test/repository.test.js was fixed and the later run passed.
- PR #3 remains open and unmerged. No merge approval has been given. Do NOT merge until the user explicitly approves.
- Issues #1 and #2 remain open.
- No frontend/backend runtime scaffolds exist in main yet; inspect to confirm.
- Figma account is connected to the team, but canonical URLs/keys for the five previously requested design files remain unverified. Do not create duplicates blindly. Verify each file and record its actual URL/key.

Non-negotiable project requirements:
- Five independent Persian-first apps: restaurant (چاشنی), café (کافه‌نگار), bookstore (کتاب‌خانه), fashion (پوشاک), events/ticketing (رویدادینو).
- JavaScript ES modules only; no TypeScript. React + Vite, Node.js 22+ + Express, PostgreSQL + Prisma, REST/OpenAPI, JWT/secure password hashing, Vitest/RTL, Node tests/Supertest, Playwright, ESLint/Prettier, Docker Compose and GitHub Actions.
- Each app owns its UI, API, domain logic, Prisma schema, tests, styles, README and distinct editable Figma file. Shared packages are generic infrastructure only; no shared business UI/domain abstractions.
- Persian is default. RTL, accessibility, keyboard use and responsive mobile/desktop behavior are mandatory.
- چاشنی: restaurant discovery, menu, reservations, orders, tracking, reviews and kitchen operations; premium dark/food-led visual identity.
- کافه‌نگار: QR table menu, mobile ordering, drink modifiers, barista queue, table operations and loyalty; warm minimal tactile identity.
- کتاب‌خانه: catalog/search, authors/publishers, cart/checkout, inventory, reading lists and reviews; literary/editorial identity.
- پوشاک: collections, campaigns, product galleries, size/color variants, stock, cart/checkout and order management; bold fashion-editorial identity.
- رویدادینو: event discovery, venue/seat selection, ticket booking, QR tickets, organizer dashboard and check-in; vibrant event-led identity.
- Every app must have a separate editable Figma file with IA, core flows, desktop/mobile layouts, design system, RTL/responsive/accessibility states. Record exact canonical URLs/keys; never invent them.

Workflow:
1. Ask for explicit approval before merging PR #3. If approval is not provided, do not merge; you may continue non-conflicting work only if branch strategy is safe.
2. After any merge, refresh main SHA and verify Actions on the exact SHA.
3. Start Sprint 1 on a clean branch from updated main. Build each app independently: React/Vite frontend, Express API, Prisma/PostgreSQL schema, health/database checks, .env.example, OpenAPI docs, initial app-specific tests and distinct design tokens. Verify independent start/build/test commands and CI.
4. Work in focused PRs; never merge without explicit approval.
5. Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md after meaningful work; update docs/PROJECT_CONTEXT.md if decisions change.
6. At the end of EVERY session provide a complete ready-to-copy next-session prompt and save the current prompt/context in the repository. Include exact SHAs, PR/CI evidence, changed paths, tests, Figma URLs or blockers, known issues, manual acceptance steps, ordered next tasks and no-merge rule.
```

