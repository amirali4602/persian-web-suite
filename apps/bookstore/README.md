# کتاب‌خانه — Online Bookstore

Book discovery, catalog search, author/publisher profiles, cart/checkout, reading lists, ratings, reviews and inventory. Visual direction: literary/editorial, spacious and book-cover-led.

Owns its React frontend, Express API, Prisma schema, domain logic, styles, tests and docs. No imports from other app domains.

**Design:** [Open Figma design](https://www.figma.com/file/fa3m5wQe1LXHtM4I5NyiPy/Persian-Web-Suite-%E2%80%94-Ketabkhane-Bookstore) · [Design audit and implementation handoff](design/figma/README.md).

## Sprint 2 customer prototype

The current Persian RTL, search-first catalogue includes:
- Search by title, author, publisher and subject keywords.
- Filter by genre and sort by newest, lowest price or title.
- Open book details with synopsis, author, publisher, ISBN, stock and tags.
- Save books to an in-memory reading list.
- Add books to an in-memory basket, change quantities and view a demo checkout confirmation.

The catalogue is seeded with sample data. Reading list and basket state are frontend-only; no API persistence, inventory reservation, payment or shipping integration is connected yet.

## Runtime foundations

- Frontend: `cd frontend && npm install && npm run dev`.
- Frontend tests/build: `cd frontend && npm test && npm run build`.
- API: `cd backend && npm install && npm run dev`.
- API liveness: `GET http://localhost:41003/api/health`.
- PostgreSQL readiness: `GET http://localhost:41003/api/health/ready` (real `SELECT 1`; 503 if unavailable).
- Backend tests: `cd backend && npm test`.
- PostgreSQL schema: `backend/prisma/schema.prisma`; OpenAPI: `backend/openapi.yaml`.
- Start shared PostgreSQL from the repository root with `docker compose up -d postgres`.
- Copy `backend/.env.example` to `backend/.env`; it targets this app's isolated schema in the shared local database.
