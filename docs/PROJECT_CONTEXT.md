# Persistent Project Context — Persian Web Suite

This file preserves the full product, technical, design, workflow and handoff context needed by future ChatGPT sessions. Read it together with PROJECT_STATE.md and docs/CHATGPT_HANDOFF.md before development.

## Vision
One Git monorepo containing five independently developed, independently runnable, portfolio-quality Persian-first full-stack web apps. Each product must have its own domain, backend, database schema, UI, visual identity, tests, docs and editable Figma file. Do not turn them into five recolored versions of one template.

## Products and scope
1. چاشنی (restaurant): restaurant discovery, restaurant profiles, menus, reservations, customer orders, order tracking, reviews, kitchen tickets and restaurant operations.
2. کافه‌نگار (cafe): QR table menu, mobile-first table ordering, drink customization and extras, order status, barista queue, table management and loyalty.
3. کتاب‌خانه (bookstore): catalog, search/categories, book detail, author/publisher profiles, cart/checkout, inventory, reading lists, ratings and reviews.
4. پوشاک (fashion): collections, campaigns, product galleries, size/color variants, stock availability, cart/checkout, order tracking and catalog/order operations.
5. رویدادینو (events/ticketing): concert/theatre/workshop discovery, event detail, venue/seat selection, ticket booking, QR tickets, organizer dashboard and attendee check-in.

## Mandatory technology choices
- JavaScript only, using ES modules. No TypeScript, Go or Python backend.
- Frontend: React + Vite.
- Backend: Node.js 22+ + Express.
- Persistence: PostgreSQL + Prisma; each app has its own schema and data model.
- API: REST + OpenAPI/Swagger.
- Authentication: JWT and secure password hashing; safe token/cookie handling and authorization.
- Tests: Vitest + React Testing Library, Node test runner where appropriate, Supertest for APIs, Playwright for E2E.
- Quality and delivery: ESLint, Prettier, Docker, Docker Compose, GitHub Actions.
- Use environment variables and .env.example files; never commit secrets.

## Local development orchestration
- Docker Compose starts PostgreSQL 16 and initializes five isolated schemas in one local database.
- Each app's backend connects through its own schema-specific DATABASE_URL.
- Root `npm run dev` starts all five frontends and all five APIs with prefixed logs; Ctrl+C stops the process group.
- `/api/health` is liveness; `/api/health/ready` runs a real PostgreSQL `SELECT 1` and returns 503 when unavailable.

## Persian-first UX requirements
Persian is the default language. Correct RTL is a core requirement. Set document language/direction, use CSS logical properties, ensure accessible semantic controls and keyboard operation, support responsive mobile/desktop layouts, and handle bidi/mixed Persian and Latin identifiers, email, phone, numbers, prices, forms and tables deliberately.

## Product independence
Each app owns frontend routing/layout, Express routes/controllers/services, domain rules, Prisma schema, API docs, fixtures, tests, styles/tokens, README and Figma file. Shared packages are restricted to generic tooling, lint/test configuration, build scripts and non-domain helpers. No shared business UI kit, generic ecommerce abstraction, shared order schema or shared admin template.

## Distinct visual direction
- چاشنی: premium, dark/elegant, food-led and photography-rich.
- کافه‌نگار: warm, minimal, tactile/editorial; optimized for mobile QR ordering.
- کتاب‌خانه: literary/editorial, spacious and typography-led; prominent covers and author stories.
- پوشاک: bold fashion-editorial, distinctive typography, strong photography and collection storytelling.
- رویدادینو: vibrant, expressive and dynamic; event-led with clear ticket/seat information.

## Figma is mandatory
The user confirmed Figma is connected. Each app must have a separate editable Figma file, not one shared file and not a recolored common template. Five file-creation operations were issued in a previous session, but canonical URLs/file keys were not returned in its visible tool output. Verify the actual files in the connected Figma workspace before creating replacements. Record the canonical URL and key in each app's design/figma/README.md and link from the app README.

Each design should include brand/cover, IA, main user flows, desktop and mobile layouts, app-specific design system/tokens/components, RTL/responsive/accessibility states, and customer plus operations surfaces.

Figma page checklist:
- restaurant: brand, IA, discovery, restaurant/menu, item detail, reservation, checkout, order tracking, kitchen operations, design system, RTL/responsive states.
- cafe: brand, QR flow, mobile menu, drink customization, table order/status, barista queue, table operations, loyalty, design system, RTL/responsive states.
- bookstore: brand, catalog IA, search/discovery, listing, book detail, author/publisher, cart/checkout, reading lists/reviews, inventory, design system, RTL/responsive states.
- fashion: brand, collections, campaign, product gallery, size/color selection, cart/checkout, order tracking, inventory/catalog admin, design system, RTL/responsive states.
- events: brand, discovery/search, event detail, venue/seat selection, ticket checkout, QR ticket, check-in, organizer dashboard, design system, RTL/responsive states.

Never claim a Figma file exists or is complete until its actual canonical URL is verified and its key flows have been designed/reviewed.

## Suggested domain boundaries
- restaurant: Restaurant, Branch, MenuCategory, MenuItem, Reservation, Order, OrderItem, KitchenTicket, Review, Customer.
- cafe: Cafe, Table, TableQRCode, MenuItem, ModifierGroup, Modifier, TableOrder, BaristaTicket, LoyaltyAccount.
- bookstore: Book, Author, Publisher, Category, InventoryItem, Cart, Order, ReadingList, Review, Customer.
- fashion: Product, Variant, Size, Color, Collection, Campaign, InventoryItem, Cart, Order, Customer.
- events: Event, Venue, Seat, TicketType, Booking, Ticket, CheckIn, Organizer, Attendee.
These are app-specific starting hypotheses, not a shared schema. Refine them as workflows are designed.

## Repository structure target
apps/<app>/{frontend,backend,tests,design/figma}; packages/ for generic tooling only; infrastructure/ for Docker/scripts; docs/{decisions,sprints,PROJECT_STATE.md,CHATGPT_HANDOFF.md,ROADMAP.md,ARCHITECTURE.md,SPRINT_STATUS.md}; .github/workflows/ for CI. Inspect and preserve the actual existing tree before changing it.

## Sprint plan
0. Foundation: monorepo standards, root config/scripts, docs, validation, CI, branch/PR workflow and issue tracking.
1. Five app foundations + Figma: independently runnable React/Vite and Express apps, Prisma/PostgreSQL schemas, health/database checks, env examples, OpenAPI, initial tests, app-specific design tokens and five verified editable Figma files.
2. Customer MVP journeys for all five products.
3. App-specific workflows: restaurant reservation/order/kitchen; cafe QR order/modifiers/barista; bookstore catalog/inventory/cart/reading lists; fashion variants/stock/campaigns; events seats/tickets/check-in.
4. Independent role-aware admin/operations dashboards.
5. Appropriate advanced capabilities: simulated payments only unless explicitly authorized, notifications, analytics, loyalty/campaign improvements.
6. Security, RTL/accessibility, responsive QA, integration/E2E, performance and Figma implementation review.
7. Documentation, demo data, deployment guides, releases and portfolio presentation.

A sprint is complete only when explicit acceptance criteria are met, automated checks pass on the exact relevant commit/PR head, docs are updated, and requested manual/visual acceptance is complete. Do not equate code generation with completion.

## Working agreement with the user
- Refresh live GitHub state before every session: main SHA, recent commits, branches, open PRs, issues, Actions and exact PR head SHAs.
- Read source-of-truth docs and relevant app/sprint/ADR docs before coding. Never trust stale chat summaries or hashes.
- Use focused branches and PRs. Parallel app work is welcome when practical, but avoid conflicting root-file edits.
- Verify CI on the exact SHA under review, not merely the branch name or an earlier commit.
- Merge PRs automatically only when the latest exact PR head has passing CI, review is clean, GitHub confirms mergeability/no conflicts, and the PR is not draft or stale. Never merge a failing, stale, draft, conflicted, or unverified PR.
- Visual/manual acceptance is reserved for the late QA/polish sprint; the user will review all five apps then. Do not block early implementation PRs on visual acceptance. The word 'continue' is not merge approval.
- Prefer incremental sprint-by-sprint work, concrete file paths, complete implementation steps and honest validation evidence.
- Do not ask the user to repeat details already present in repository docs or retrievable connected tools.
- Do not require manual testing after every tiny edit; provide a concise acceptance checklist when a feature is ready or when requested.
- At checkpoints, report changed files, commit SHA, PR, CI run/result, remaining work, blockers and manual acceptance steps.

## Mandatory continuation-prompt policy
At the end of EVERY assistant development session or sprint, always provide a complete ready-to-copy prompt for the next ChatGPT session, even if work is partial or blocked. This is a hard project requirement.

The same prompt/context must be persisted in PROJECT_STATE.md and docs/CHATGPT_HANDOFF.md. Update PROJECT_STATE.md, docs/CHATGPT_HANDOFF.md and docs/SPRINT_STATUS.md after meaningful work. The next-session prompt must include repository URL; exact verified main SHA; active branch/PR/state/head SHA; issues; exact CI run IDs, SHAs and conclusions; completed tasks and changed paths; architecture/API/domain decisions; tests; all five Figma URLs/keys or explicit verification blockers; known bugs/limitations; environment/dependency requirements; manual acceptance steps; ordered next tasks and acceptance criteria; and the no-merge-without-explicit-approval rule.

Do not fabricate links, SHA values, CI results, Figma URLs or completion claims. Mark unknowns as pending verification. Keep personal information unrelated to this software project out of the project handoff.

## Historical baseline to re-check
- Main was last observed at 7f37b4b33f86a5c62c0b591ec24f98196bfb942b.
- CI run 52006851671 passed on that SHA.
- Issues #1 (Sprint 0) and #2 (Sprint 1) were last observed open.
- Branch docs/continuation-prompt-and-figma-policy exists.
- A previous session reported PR #3, but later live issue search did not confirm it. Verify whether PR #3 exists and its actual state/head before treating it as active.
- Five Figma creation operations were issued; canonical URLs/keys still need verification.
- Runtime app scaffolds were last reported not implemented. Inspect the tree to confirm.
- No explicit merge approval had been given.

## Next-session procedure
1. Refresh live GitHub repository metadata, main SHA, recent commits, branches, PRs, issues and Actions.
2. Confirm any reported PR #3 exists; inspect current head and CI on exact SHA.
3. Read README, PROJECT_STATE, CHATGPT_HANDOFF, ROADMAP, ARCHITECTURE, SPRINT_STATUS, CONTRIBUTING, ADRs, sprint docs, all app READMEs and all Figma READMEs.
4. Inspect the actual repository tree and reconcile contradictory/stale docs.
5. Verify the five Figma files in the connected workspace, record exact URLs/keys and avoid duplicates.
6. Verify current main CI; close Sprint 0 only when its acceptance criteria genuinely pass.
7. Start/continue Sprint 1 with independently runnable app foundations, using separate app-specific workstreams where feasible.
8. Update durable state and handoff docs after meaningful checkpoints.
9. End the response with a complete copy-paste prompt for the following session and update the repository copy.