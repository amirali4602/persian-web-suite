# کافه‌نگار — QR Café Experience

QR table menus, configurable drinks/extras and persisted table ordering. Visual direction remains warm, minimal, tactile and editorial. This app owns its frontend, API, Prisma schema, domain logic, styles, tests and docs.

**Design:** [Existing Cafe Negar Figma design](https://www.figma.com/file/jXA9ic3ahFlTrqxMU761C0/Persian-Web-Suite-%E2%80%94-Cafe-Negar-Caf%C3%A9). It was not inspected or changed during this engineering slice.

## QR table ordering

- `GET /api/v1/tables/:qrToken/menu` resolves a QR table and returns cafe identity, table label, available menu items and item-specific modifiers.
- Seed data creates Cafe Negar, tables 01–08, ten menu items and allowed modifiers. Development tokens are `cafenegar-table-01-qr` through `cafenegar-table-08-qr`; replace deterministic demo tokens with unguessable values before production QR codes are printed.
- `POST /api/v1/orders` accepts table token, menu-item IDs, quantities and allowed modifier IDs. The server validates ownership/availability and calculates prices from database values.
- Persisted orders snapshot item names, base prices, quantities, configured unit/line totals and modifier configuration.
- Orders start `received` and `unpaid`. No online payment, POS integration or staff status-mutation endpoint is exposed.

The existing Persian RTL menu/customizer/basket is API-backed and retains the warm, minimal design. Use `?token=<qr-token>`; legacy `?table=04` and no-query local preview resolve to the deterministic demo token. Cart totals are estimates; server response is authoritative.

## Runtime
- Frontend: `cd frontend && npm install && npm test && npm run build`.
- API: `cd backend && npm install && npm test`.
- Seed: `cd backend && npm run db:seed`.
- Prisma: `npx prisma db push` and `npx prisma validate` from backend.
- Menu: `GET http://localhost:41002/api/v1/tables/cafenegar-table-04-qr/menu`.
- Order: `POST http://localhost:41002/api/v1/orders`.

## Public write protection

Public reservation/checkout writes are limited to 20 requests per client IP per 60 seconds by default. The API returns HTTP 429 with `Retry-After` and `RateLimit-*` headers when the limit is exceeded. Configure `PUBLIC_WRITE_RATE_LIMIT_MAX` and `PUBLIC_WRITE_RATE_LIMIT_WINDOW_MS` to change the defaults. The current limiter uses a bounded in-process memory store; it resets on restart and is not shared across instances. Multi-instance deployments need a shared rate-limit store. When running behind a trusted reverse proxy, set `TRUST_PROXY_HOPS` to the exact number of controlled proxy hops; leave it at 0 for direct access.

## Checkout retry safety

The public `POST /api/v1/orders` endpoint requires an `Idempotency-Key` header. The browser generates a random key for a checkout attempt and reuses it when retrying the same cart after an ambiguous network failure. The server stores SHA-256 hashes of the key and normalized request payload on the order; it does not persist the raw key, QR table token or submitted payload in an idempotency record.

- Same key + same payload: returns the original order (HTTP 200 on replay).
- Same key + different payload: returns HTTP 409 `IDEMPOTENCY_KEY_REUSED`.
- Concurrent requests with the same key are protected by a PostgreSQL unique constraint; only one order is created.
- The hashes are retained for the lifetime of the order. There is no separate TTL/cleanup job, so deleting an order also removes its idempotency record.
- If the customer changes the cart, the browser starts a new idempotency key. Cart controls are locked while a checkout request is in flight.

This is app-local to Cafe Negar. Other applications have not yet adopted this contract.
