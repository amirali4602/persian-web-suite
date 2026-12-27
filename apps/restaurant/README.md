# چاشنی — Restaurant Platform

Restaurant discovery and operations: menus, table reservations, customer ordering, order tracking, reviews and kitchen workflow. Visual direction: premium, dark/elegant and food-photography-led.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Figma handoff](design/figma/README.md).

## Sprint 2 customer prototype

The current Persian RTL customer-facing prototype includes:
- Search restaurants by name, location and menu keywords.
- Filter by restaurant category.
- Open restaurant details and browse sample menu items.
- Add menu items to an in-memory basket and adjust quantities.
- Fill a demo reservation request and view its confirmation.

The sample restaurants, basket and reservation are frontend-only state. No backend persistence, live reservation provider, payment or order dispatch is connected yet; those belong to later domain/persistence work.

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
