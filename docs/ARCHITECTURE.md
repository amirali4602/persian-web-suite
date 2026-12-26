# Architecture

## Stack
JavaScript ES modules only; Node.js 22+; React + Vite; Express; PostgreSQL + Prisma; REST/OpenAPI; Vitest + React Testing Library; Supertest; Playwright; ESLint; Prettier; Docker Compose.

## Isolation
Each app owns its frontend, backend, Prisma schema, domain services, API routes, CSS/design tokens, tests, fixtures and documentation. No cross-app business logic or shared UI templates. Shared packages are restricted to generic tooling/configuration/testing utilities.

## Persian / RTL
Persian is the default locale. Use correct document lang/dir, CSS logical properties, responsive layouts and deliberate handling of mixed Persian/Latin text, numbers, forms, tables, dialogs, navigation and charts. Verify keyboard accessibility.

## Required Figma deliverables
Each application MUST have its own editable Figma design file. The actual editable file is hosted in Figma; its canonical URL, status, page inventory, decisions and handoff notes must be recorded inside that app at `design/figma/README.md`. Approved exports, screenshots and design tokens belong under the app's `design/` directory. Do not invent URLs or claim creation until verified. Sprint 1 is not complete until all five distinct files exist and main customer flows plus responsive RTL states have been reviewed.

## Mandatory continuation prompts
Every assistant development session/sprint must end with a ready-to-copy next-session prompt. The same prompt or its current authoritative contents must be stored in `PROJECT_STATE.md` and `docs/CHATGPT_HANDOFF.md`. It must instruct the next session to refresh live GitHub state and read repository docs first, and carry forward exact SHAs, PR/CI evidence, Figma URLs/status, blockers, and approval requirements.

## Independent domain boundaries
- restaurant: Restaurant, Branch, MenuCategory, MenuItem, Reservation, Order, OrderItem, KitchenTicket, Review.
- cafe: Cafe, Table, MenuItem, ModifierGroup, Modifier, TableOrder, BaristaTicket, LoyaltyAccount.
- bookstore: Book, Author, Publisher, Category, InventoryItem, Cart, Order, ReadingList, Review.
- fashion: Product, Variant, Size, Color, Collection, Campaign, InventoryItem, Cart, Order.
- events: Event, Venue, Seat, TicketType, Booking, Ticket, CheckIn, Organizer.
These are app-specific starting hypotheses, not a shared database schema.
