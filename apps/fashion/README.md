# پوشاک — Fashion Commerce

Pooshak is an independent Persian-first fashion storefront with an editorial campaign, collections, search, product variants, a browser wishlist and a cart connected to a PostgreSQL-backed checkout API.

## Product experience

- Preserve the existing bold fashion-editorial visual identity and responsive Persian RTL layout.
- Catalogue, search, collection filtering and sorting are loaded from this app's API.
- Product detail exposes size/color-specific SKU, price and stock.
- Wishlist and pre-checkout cart state remain in the browser.
- Checkout submits customer contact information and variant IDs with quantities only. The API reads authoritative prices and stock, decrements variant inventory transactionally and persists immutable order-item snapshots.
- Orders are persisted as `received` and `unpaid`. There is no payment gateway, shipping integration, staff inventory endpoint or unauthenticated staff mutation API.

## Runtime

- Frontend: `cd frontend && npm install && npm run dev` (Vite on port 5176).
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev` (port 41004).
- API liveness: `GET http://localhost:41004/api/health`.
- PostgreSQL readiness: `GET http://localhost:41004/api/health/ready`.
- Catalogue: `GET /api/v1/collections`, `GET /api/v1/products`, `GET /api/v1/products/:slug`.
- Checkout: `POST /api/v1/orders`; send customer name/email/phone and `items: [{ variantId, quantity }]`. Do not send price or total.
- Prisma schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Seed: `cd backend && npm run db:seed`. Seed upserts catalogue metadata and creates initial variant stock only once; reruns do not reset mutable inventory.
- Start PostgreSQL from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; its URL targets the isolated `fashion` schema.
