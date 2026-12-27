## Live continuation update — 2026-12-27 19:15 UTC

- Current main: `52476cd4e0c316ea871ed23a051893b89b03b4be`.
- PR #30 is merged. Exact head `74d7d111f2652ee211a45b2cc1b69046685261f8`; merge commit/current main `52476cd4e0c316ea871ed23a051893b89b03b4be`; exact-head CI [52142819777](https://github.com/amirali4602/persian-web-suite/actions/runs/52142819777) passed all seven jobs. PR #30 changed 18 files, recording all five canonical Figma file identities and linking app/root READMEs.
- No open PRs. Issue #2 remains open.
- Current main CI [52158106207](https://github.com/amirali4602/persian-web-suite/actions/runs/52158106207) is running on the exact current main SHA. Six jobs passed; Playwright smoke tests were still in progress at the latest poll. Recheck before reporting main CI complete.
- Sprint 1 Figma redesign remains the current priority by the user's latest explicit instruction. This supersedes older issue/commentary that treated redesign as deferred until later QA.
- Figma access is still rate-limited. Native Figma MCP `get_metadata` returned the Starter-plan tool-call-limit message. Composio `FIGMA_DISCOVER_FIGMA_RESOURCES` returned “Rate limit exceeded” for Chashni. The targeted fallback `FIGMA_GET_FILE_NODES` for the previously known Ketabkhane homepage node `2:2` returned HTTP 429. Stop all further Figma read/write retries until the rate limit plausibly resets.
- No screenshots were visually inspected and no canvas edits/redesigns were made. All five canonical file identities/URLs remain verified from earlier metadata reads; actual pages, frames, editable layer structure, content coverage, responsive states and visual quality remain unverified.
- Canonical files: Chashni `p1okJQINw7XaEWQQyMy4TV`; Cafe Negar `jXA9ic3ahFlTrqxMU761C0`; Ketabkhane `fa3m5wQe1LXHtM4I5NyiPy`; Pooshak `gKseHyMiRuhn5mdkP9dwgd`; Roydadino `ljgFHtRhlMkL9juzUbJXuU`. Never touch duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.
- Design directions: Chashni photography-led restaurant editorial; Pooshak bold fashion campaign/asymmetric grids; Ketabkhane search/catalogue-first bookstore; Cafe Negar minimal warm menu-focused café; Roydadino dynamic event discovery/date navigation/varied cards. Preserve Persian RTL, individual app identity and editable Figma layers.
- Keep Issue #2 open until every Figma hard acceptance criterion is verified and the user accepts all five designs.

## Current verified session — 2026-12-27

- PR #29 merged at `0c214845ebcca95a5415231a51909fa97cf6b603` from exact head `c1c5b6aca1e4263ffce76d7bc0634aa0ba303be9`; exact-head CI [52140516366](https://github.com/amirali4602/persian-web-suite/actions/runs/52140516366) passed 7/7. GitHub reported mergeable=true, mergeable_state=clean, draft=false; review submissions and review threads were empty.
- Post-merge main run [52141982261](https://github.com/amirali4602/persian-web-suite/actions/runs/52141982261) on exact main SHA `0c214845ebcca95a5415231a51909fa97cf6b603` was in progress at last check: six jobs passed and Playwright smoke tests were still running. Recheck before reporting main CI complete.
- Latest post-merge refresh showed no open PRs; Issue #2 remains open.
- All five intended Figma Design file identities and canonical URLs are now metadata-verified. Each app Figma README records the canonical URL, exact key, returned file name, owner role, editor type, link-access setting, metadata version and current blocker. Each app README and the root README link to the canonical design.
- Composio file-tree calls returned HTTP 429 for all five files. Native Figma MCP session creation succeeded, but native metadata access reported the Starter-plan tool-call limit. No screenshots were visually inspected and no canvas edits were completed. Actual page/layer coverage, editable structure, responsive states and visual quality remain unverified.
- User explicitly resumed Sprint 1 Figma work; this supersedes older “do not inspect/change Figma” instructions. Keep Issue #2 open. Do not touch duplicate Chashni key `u2lA8s02kzQ5Iyl4Kmbdos`.

# Architecture

## Stack

JavaScript ES modules only; Node.js 22+; React + Vite; Express; PostgreSQL + Prisma; REST/OpenAPI; Vitest + React Testing Library; Supertest; Playwright; ESLint; Prettier; Docker Compose.

## Isolation

Each app owns its frontend, Prisma schema, domain services, API routes, CSS/design tokens, tests, fixtures and documentation. No cross-app business logic or shared UI templates. Shared packages are restricted to generic tooling/configuration/testing utilities. All five apps use one local PostgreSQL instance with five isolated schemas: restaurant, cafe, bookstore, fashion and events.

## Local orchestration

`docker compose up -d postgres` starts PostgreSQL 16 with a healthcheck and initializes the five app schemas. Copy each backend's `.env.example` to `.env`. Root `npm run dev` starts all ten independent frontend and backend processes with per-process log prefixes; Ctrl+C stops the group. Apps can still be started individually.

## API health semantics

- `GET /api/health` is a liveness endpoint: it confirms the Express process is responding and does not depend on PostgreSQL.
- `GET /api/health/ready` is a readiness endpoint: it executes a real `SELECT 1` through that app's Prisma client. It returns 200 only when PostgreSQL is reachable, otherwise 503.
- Each app owns its PrismaClient instance and its own schema URL.

## Persian / RTL

Persian is the default locale. Use correct document lang/dir, CSS logical properties, responsive layouts and deliberate handling of mixed Persian/Latin text, numbers, forms, tables, dialogs, navigation and charts. Verify keyboard accessibility.

## Required Figma deliverables

Each application MUST have its own editable Figma design file. The actual editable file is hosted in Figma; its canonical URL, status, page inventory, decisions and handoff notes must be recorded inside that app at `design/figma/README.md`. Approved exports, screenshots and design tokens belong under the app's `design/` directory. Do not invent URLs or claim creation until verified. Sprint 1 is not complete until all five distinct files' contents and editable layers are inspected, redesigned, visually verified, and accepted by the user across main customer flows and responsive RTL states.

## Mandatory continuation prompts

Every assistant development session/sprint must end with a ready-to-copy next-session prompt. The same prompt or its current authoritative contents must be stored in `PROJECT_STATE.md` and `docs/CHATGPT_HANDOFF.md`. It must instruct the next session to refresh live GitHub state and read repository docs first, and carry forward exact SHAs, PR/CI evidence, Figma URLs/status, blockers, and approval requirements.

## Independent domain boundaries

- restaurant: Restaurant, Branch, MenuCategory, MenuItem, Reservation, Order, OrderItem, KitchenTicket, Review.
- cafe: Cafe, Table, TableQRCode, MenuItem, ModifierGroup, Modifier, TableOrder, BaristaTicket, LoyaltyAccount.
- bookstore: Book, Author, Publisher, Category, InventoryItem, Cart, Order, ReadingList, Review.
- fashion: Product, Variant, Size, Color, Collection, Campaign, InventoryItem, Cart, Order.
- events: Event, Venue, Seat, TicketType, Booking, Ticket, CheckIn, Organizer.
These are app-specific starting hypotheses, not a shared database schema.
