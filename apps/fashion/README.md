# پوشاک — Fashion Commerce

Editorial collections, product galleries, size/color variants, cart/checkout, campaigns, stock and order management. Visual direction: bold fashion editorial, distinctive typography and strong photography.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Figma handoff](design/figma/README.md).
## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- API: `cd backend && npm install && npm run dev`.
- API liveness: `GET http://localhost:41004/api/health`.
- PostgreSQL readiness: `GET http://localhost:41004/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Start the shared PostgreSQL instance from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; it targets this app's isolated schema in the shared local database.
