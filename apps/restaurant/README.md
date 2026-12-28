# چاشنی — Restaurant Platform

Restaurant discovery and operations: menus, table reservations, customer ordering, order tracking, reviews and kitchen workflow. Visual direction: premium, dark/elegant and food-photography-led.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Open Figma design](https://www.figma.com/file/p1okJQINw7XaEWQQyMy4TV/Persian-Web-Suite-%E2%80%94-Chashni-Restaurant) · [Design audit and implementation handoff](design/figma/README.md).

## Customer discovery and menu

The Persian RTL customer experience now reads its restaurant catalogue from the Chashni API:
- The discovery page loads restaurants and branches from `GET /api/v1/restaurants`.
- Opening a restaurant loads its available menu items and branches from `GET /api/v1/restaurants/{slug}`.
- Search and category filters operate on the API-backed catalogue; menu items added to the basket use persisted API identifiers and prices.
- The frontend displays loading, retryable API failure and empty-menu states.

The basket is browser-memory state until checkout. Checkout is limited to one restaurant per order and creates a persisted pickup order through `POST /api/v1/orders`. The API validates the branch, customer contact details and requested menu items, recalculates prices from currently available database menu items, and stores order-item price/name snapshots in PostgreSQL. Orders start as `received` with payment status `unpaid`; no payment gateway or online card capture is integrated. Each order receives a one-time 256-bit tracking token. Only the SHA-256 token hash is stored; `GET /api/v1/orders/track` using an `Authorization: Bearer <token>` header returns a limited status/item summary without customer contact details. The customer confirmation displays the private tracking token and can retrieve the current status. Staff status-management endpoints are not exposed until an authenticated staff workflow is implemented.

## Reservations

The reservation form posts to `POST /api/v1/branches/{branchId}/reservations`. It sends the selected branch, guest name, an ISO date-time and party size. A successful response displays the server-created reservation ID, guest, date/time and pending status. Validation/network errors remain in the form for correction.

The API validates guest name, future start time and party size (1–20), verifies the branch and persists reservations through Prisma/PostgreSQL. Each branch has a configurable seat capacity (default 40) and reservation duration (default 90 minutes). Overlapping bookings consume capacity until their status is `cancelled`; the API serializes reservation decisions per branch in PostgreSQL and returns HTTP 409 when a new party would exceed capacity. Authentication and production booking notifications are not yet implemented.

## Deterministic demo data

With PostgreSQL running and `DATABASE_URL` configured:

```bash
cd apps/restaurant/backend
npm install
npx prisma db push
npm run db:seed
npm run dev
```

The seed creates four sample restaurants, one branch per restaurant and their menu items. It uses stable IDs/upserts and is safe to run repeatedly; it updates only its own seeded records.

## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev` (Vite).
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev` (Express).
- API liveness: `GET http://localhost:41001/api/health`.
- PostgreSQL readiness: `GET http://localhost:41001/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Backend tests: `cd backend && npm test`.
- Database schema: `backend/prisma/schema.prisma` (PostgreSQL).
- OpenAPI: `backend/openapi.yaml`.
- Environment template: `backend/.env.example`.
- Repository root: `npm run dev` starts all five frontends and APIs.

## Public write protection

Public reservation/checkout writes are limited to 20 requests per client IP per 60 seconds by default. The API returns HTTP 429 with `Retry-After` and `RateLimit-*` headers when the limit is exceeded. Configure `PUBLIC_WRITE_RATE_LIMIT_MAX` and `PUBLIC_WRITE_RATE_LIMIT_WINDOW_MS` to change the defaults. The current limiter uses a bounded in-process memory store; it resets on restart and is not shared across instances. Multi-instance deployments need a shared rate-limit store. When running behind a trusted reverse proxy, set `TRUST_PROXY_HOPS` to the exact number of controlled proxy hops; leave it at 0 for direct access.
