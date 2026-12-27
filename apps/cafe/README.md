# کافه‌نگار — QR Café Experience

QR table menus, mobile ordering, configurable drinks/extras, barista queue, table operations and loyalty. Visual direction: warm, minimal, tactile and editorial.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Open Figma design](https://www.figma.com/file/jXA9ic3ahFlTrqxMU761C0/Persian-Web-Suite-%E2%80%94-Cafe-Negar-Caf%C3%A9) · [Design audit and implementation handoff](design/figma/README.md).

## Sprint 2 customer prototype

The current Persian RTL customer-facing prototype includes:
- Table identification from a QR-style URL query such as `?table=07` (default demo table: 04).
- Search and filter the warm, menu-first café catalogue.
- Customize drink size, milk, sweetness and extras with live price calculation.
- Add configured drinks to an in-memory table basket and adjust quantities.
- Submit a clearly labelled demo order and view a barista-queue confirmation.

The URL query resolves a table label; QR generation/scanning is not implemented. Menu data, basket and barista confirmation are frontend-only. No API persistence, POS/barista integration or payment is connected yet.

## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev`.
- API liveness: `GET http://localhost:41002/api/health`.
- PostgreSQL readiness: `GET http://localhost:41002/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Backend tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Start shared PostgreSQL from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; it targets this app's isolated schema in the shared local database.
