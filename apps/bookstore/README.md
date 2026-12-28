# کتاب‌خانه — Online Bookstore

Book discovery, catalogue search, author/publisher profiles, reading lists and customer orders. Visual direction: literary/editorial, spacious and book-cover-led. The existing Persian RTL search-first interface is preserved.

Owns its React frontend, Express API, Prisma/PostgreSQL schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Open Figma design](https://www.figma.com/file/fa3m5wQe1LXHtM4I5NyiPy/Persian-Web-Suite-%E2%80%94-Ketabkhane-Bookstore) · [Design audit and implementation handoff](design/figma/README.md). Figma was not inspected or modified during this engineering slice.

## Database-backed customer workflows

- PostgreSQL catalogue for eight books with author, publisher and category relations, ISBN, description, tags, rating, year, price and stock.
- Deterministic, repeatable seed: run `npm run db:seed` from `backend` after applying the Prisma schema.
- Public read-only catalogue APIs support title/author/publisher/category/tag search, category filtering, sorting, category counts and book detail.
- Customer basket remains local to the browser until checkout; checkout submits only book IDs and quantities.
- The API calculates prices from PostgreSQL, validates customer contact and quantities, checks stock and creates order/item price snapshots in one serializable transaction.
- Orders are recorded as `received/unpaid`. Stock is decremented atomically at order creation. No payment gateway, shipping integration, staff inventory endpoint or unauthenticated staff mutation exists.
- Reading list is still browser-only. Customer order retrieval and cancellation are not exposed.

## Runtime and validation

- Frontend: `cd frontend && npm install && npm run dev`.
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev`.
- API liveness: `GET http://localhost:41003/api/health`.
- PostgreSQL readiness: `GET http://localhost:41003/api/health/ready`.
- Catalogue: `GET /api/v1/books?search=...`, optional `category` and `sort`.
- Book detail: `GET /api/v1/books/:bookId`.
- Categories: `GET /api/v1/categories`.
- Checkout: `POST /api/v1/orders`; OpenAPI contract is in `backend/openapi.yaml`.
- Backend tests: `cd backend && npm test`; set `RUN_DATABASE_INTEGRATION=true` to include real PostgreSQL integration tests.
- Start shared PostgreSQL from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; it targets this app's isolated schema in the shared local database.

## Public write protection

Public reservation/checkout writes are limited to 20 requests per client IP per 60 seconds by default. The API returns HTTP 429 with `Retry-After` and `RateLimit-*` headers when the limit is exceeded. Configure `PUBLIC_WRITE_RATE_LIMIT_MAX` and `PUBLIC_WRITE_RATE_LIMIT_WINDOW_MS` to change the defaults. The current limiter uses a bounded in-process memory store; it resets on restart and is not shared across instances. Multi-instance deployments need a shared rate-limit store. When running behind a trusted reverse proxy, set `TRUST_PROXY_HOPS` to the exact number of controlled proxy hops; leave it at 0 for direct access.
