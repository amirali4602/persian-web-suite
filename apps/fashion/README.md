# پوشاک — Fashion Commerce

Editorial collections, product galleries, size/color variants, cart/checkout, campaigns, stock and order management. Visual direction: bold fashion editorial, distinctive typography and strong photography.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Figma handoff](design/figma/README.md).
## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- API: `cd backend && npm install && npm run dev`.
- Health: `GET http://localhost:41004/api/health`.
- Tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Configure local environment from `backend/.env.example`.
