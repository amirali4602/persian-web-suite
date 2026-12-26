# چاشنی — Restaurant Platform

Restaurant discovery and operations: menus, table reservations, customer ordering, order tracking, reviews and kitchen workflow. Visual direction: premium, dark/elegant and food-photography-led.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains. Setup instructions will be completed with the Sprint 1 scaffold.

**Design:** [Figma handoff](design/figma/README.md).
## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev` (Vite).
- API: `cd backend && npm install && npm run dev` (Express).
- API liveness: `GET http://localhost:41001/api/health`.
- PostgreSQL readiness: `GET http://localhost:41001/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Tests: `cd backend && npm test`.
- Database schema: `backend/prisma/schema.prisma` (PostgreSQL).
- OpenAPI: `backend/openapi.yaml`.
- Environment template: `backend/.env.example`.

This is the independent Sprint 1 foundation. Product workflows and database-backed persistence are subsequent milestones.
