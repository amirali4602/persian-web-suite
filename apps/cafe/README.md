# کافه‌نگار — QR Café Experience

QR table menus, mobile ordering, configurable drinks/extras, barista queue, table operations and loyalty. Visual direction: warm, minimal, tactile and editorial.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Figma handoff](design/figma/README.md).
## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- API: `cd backend && npm install && npm run dev`.
- Health: `GET http://localhost:41002/api/health`.
- Tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Configure local environment from `backend/.env.example`.
