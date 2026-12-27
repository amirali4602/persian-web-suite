# پوشاک — Fashion Commerce

Editorial collections, product galleries, size/color variants, cart/checkout, campaigns, stock and order management. Visual direction: bold fashion editorial, distinctive typography and strong photography.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Open Figma design](https://www.figma.com/file/gKseHyMiRuhn5mdkP9dwgd/Persian-Web-Suite-%E2%80%94-Pooshak-Fashion) · [Design audit and implementation handoff](design/figma/README.md).

## Sprint 2 customer prototype

The current Persian RTL campaign storefront includes:
- Campaign-led landing section and collection navigation.
- Search, collection filters and sorting.
- Product detail selection for size and color variants.
- Variant-specific SKU, stock and price display.
- Wishlist and variant-aware in-memory cart with quantity controls.
- Clearly labelled demo checkout confirmation.

Products, wishlist and cart are frontend-only sample state. No API persistence, inventory reservation, payment or fulfilment integration is connected yet; these are Sprint 3 domain-workflow tasks.

## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev`.
- API liveness: `GET http://localhost:41004/api/health`.
- PostgreSQL readiness: `GET http://localhost:41004/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Backend tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Start shared PostgreSQL from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; it targets this app's isolated schema in the shared local database.
