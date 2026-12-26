# Sprint Status

| Sprint | Status | Summary |
|---|---|---|
| 0 — Foundation | In progress | Root docs/configuration, repository validation, tests, CI and tracking are present. PR #3 adds durable context/handoff policy; its latest CI is green. |
| 1 — App foundations + Figma | Not started | Five independent React/Express/Prisma app foundations and five verified editable Figma files remain outstanding. |
| 2 — Customer MVP | Not started | Distinct customer journeys. |
| 3 — Domain workflows | Not started | Business rules and persistence. |
| 4 — Admin/operations | Not started | Independent dashboards. |
| 5 — Advanced capabilities | Not started | Simulated payments, analytics and notifications where appropriate. |
| 6 — QA and polish | Not started | RTL, accessibility, security, E2E and Figma review. |
| 7 — Delivery | Not started | Deployment, demos and releases. |

## Verified CI and PR evidence
- Main `7f37b4b33f86a5c62c0b591ec24f98196bfb942b`: CI run [52006851671](https://github.com/amirali4602/persian-web-suite/actions/runs/52006851671) passed.
- PR #3 [documentation/handoff policy](https://github.com/amirali4602/persian-web-suite/pull/3), branch `docs/continuation-prompt-and-figma-policy`, latest head `d69b1660c430344ec5f7f34ef59ecc35f2bd7078`: CI run [52011731225](https://github.com/amirali4602/persian-web-suite/actions/runs/52011731225) passed.
- Earlier PR run 52011411488 failed due to a stale Figma handoff assertion. `test/repository.test.js` was updated to accept the current pending-verification status; run 52011731225 passed validation and tests.
- PR #3 is still open/unmerged. Explicit user approval is required before merge.
- Issues #1 and #2 are still open.

## Per-app status

| App | Runtime scaffold | Dedicated Figma | MVP | Tests |
|---|---|---|---|---|
| restaurant / چاشنی | Pending | Prior creation requested; canonical URL/key pending verification | Pending | Root repo test only |
| cafe / کافه‌نگار | Pending | Prior creation requested; canonical URL/key pending verification | Pending | Root repo test only |
| bookstore / کتاب‌خانه | Pending | Prior creation requested; canonical URL/key pending verification | Pending | Root repo test only |
| fashion / پوشاک | Pending | Prior creation requested; canonical URL/key pending verification | Pending | Root repo test only |
| events / رویدادینو | Pending | Prior creation requested; canonical URL/key pending verification | Pending | Root repo test only |

## Mandatory handoff rule
Every development session/sprint must end with a complete copy-paste continuation prompt for the next ChatGPT session. The authoritative full prompt is stored in `PROJECT_STATE.md`; keep it current and provide it in the final response. Read `docs/PROJECT_CONTEXT.md` before implementation.

## Next steps
1. Get explicit user approval before merging PR #3; do not infer approval from “continue”.
2. After merge, refresh main SHA and verify CI on that exact SHA.
3. Verify the five existing Figma files and record canonical URLs/keys without creating duplicates.
4. Start Sprint 1: independent React/Vite, Express, Prisma/PostgreSQL, health checks, env examples, OpenAPI and app-specific tests for each app.
5. Update these docs and the copy-paste handoff at every meaningful checkpoint.
