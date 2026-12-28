# رویدادینو — Events & Ticketing

رویدادینو is an independent Persian-first event discovery and ticket reservation application. Its vibrant event-led visual direction, editorial poster hero and Persian RTL calendar/filter experience are preserved.

## Customer workflow

- Search and filter persisted events by title, venue, organizer, city, category and date.
- Open event details with organizer, venue, ticket types, server prices and remaining capacity.
- Submit a reservation with customer name, email and ticket type IDs/quantities only.
- The API validates event ownership and capacity, calculates totals from PostgreSQL, conditionally decrements ticket availability in a serializable transaction and persists immutable ticket snapshots.
- A unique cryptographically random bearer QR token is issued for each ticket. The customer sees the tokens in the booking confirmation.
- Bookings are reserved and unpaid. There is no payment gateway, check-in endpoint, organizer dashboard or public ticket redemption endpoint yet.

Favorites and the pre-checkout basket remain browser-only. One booking is restricted to a single event so each event reservation is independently capacity-checked and atomic.

## Runtime

- Frontend: `cd frontend && npm install && npm run dev` (port 5177).
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev` (port 41005).
- Liveness: `GET http://localhost:41005/api/health`.
- PostgreSQL readiness: `GET http://localhost:41005/api/health/ready`.
- Schema: `backend/prisma/schema.prisma`.
- Seed: `cd backend && npm run db:seed`.
- Backend tests: `cd backend && npm test`; set `RUN_DATABASE_INTEGRATION=true` to run PostgreSQL integration tests.
- OpenAPI contract: `backend/openapi.yaml`.
- Start shared PostgreSQL at repository root: `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; its URL targets the isolated `events` schema.

## Public write protection

Public reservation/checkout writes are limited to 20 requests per client IP per 60 seconds by default. The API returns HTTP 429 with `Retry-After` and `RateLimit-*` headers when the limit is exceeded. Configure `PUBLIC_WRITE_RATE_LIMIT_MAX` and `PUBLIC_WRITE_RATE_LIMIT_WINDOW_MS` to change the defaults. The current limiter uses a bounded in-process memory store; it resets on restart and is not shared across instances. Multi-instance deployments need a shared rate-limit store. When running behind a trusted reverse proxy, set `TRUST_PROXY_HOPS` to the exact number of controlled proxy hops; leave it at 0 for direct access.
