# رویدادینو — Events & Ticketing

Event discovery for concerts, theatre and workshops; seat/ticket booking, QR digital tickets, organizer dashboard and attendee check-in. Visual direction: vibrant, dynamic and event-led; not a store reskin.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Open Figma design](https://www.figma.com/file/ljgFHtRhlMkL9juzUbJXuU/Persian-Web-Suite-%E2%80%94-Roydadino-Events) · [Design audit and implementation handoff](design/figma/README.md).

## Sprint 2 customer prototype

The current Persian RTL event-discovery prototype includes:
- Persian-calendar date navigation for upcoming events.
- Category filters and search by event title, venue, organizer or city.
- Varied featured and standard event cards with event details.
- Save events to an in-memory favorites list.
- Select ticket types and quantities with live price calculation.
- In-memory ticket basket and clearly labelled demo checkout confirmation.

Events, favorites and bookings are frontend-only sample state. No API persistence, capacity locking, payment, QR ticket issuance or attendee check-in integration is connected yet; these are Sprint 3 domain-workflow tasks.

## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev`.
- API liveness: `GET http://localhost:41005/api/health`.
- PostgreSQL readiness: `GET http://localhost:41005/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Backend tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Start shared PostgreSQL from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; it targets this app's isolated schema in the shared local database.
