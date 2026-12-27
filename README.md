# Persian Web Suite

A monorepo containing five independent, Persian-first, RTL web applications built with JavaScript across the frontend and backend.

## Applications

| Application | Concept | Frontend | API | Figma |
|---|---|---:|---:|
| Restaurant (چاشنی) | Restaurant ordering and management | 5173 | 41001 | [Design](https://www.figma.com/file/p1okJQINw7XaEWQQyMy4TV/Persian-Web-Suite-%E2%80%94-Chashni-Restaurant) |
| Café (کافه‌نگار) | QR-first café experience | 5174 | 41002 | [Design](https://www.figma.com/file/jXA9ic3ahFlTrqxMU761C0/Persian-Web-Suite-%E2%80%94-Cafe-Negar-Caf%C3%A9) |
| Bookstore (کتاب‌خانه) | Online bookstore | 5175 | 41003 | [Design](https://www.figma.com/file/fa3m5wQe1LXHtM4I5NyiPy/Persian-Web-Suite-%E2%80%94-Ketabkhane-Bookstore) |
| Fashion (پوشاک) | Fashion commerce | 5176 | 41004 | [Design](https://www.figma.com/file/gKseHyMiRuhn5mdkP9dwgd/Persian-Web-Suite-%E2%80%94-Pooshak-Fashion) |
| Events (رویدادینو) | Events and ticketing | 5177 | 41005 | [Design](https://www.figma.com/file/ljgFHtRhlMkL9juzUbJXuU/Persian-Web-Suite-%E2%80%94-Roydadino-Events) |

## Engineering principles

- JavaScript only: React + Vite in the browser; Node.js + Express on the server.
- PostgreSQL + Prisma schemas are independent per app, using separate PostgreSQL schemas.
- Each application owns its frontend, backend, domain model, API, database schema, styles, tests, and documentation.
- Shared code is limited to genuinely cross-cutting infrastructure; no shared business UI or domain logic.
- Persian is the primary product language. All applications support RTL document direction and responsive layouts.
- Pull requests are merged automatically only after review is clean, GitHub confirms mergeability, and CI passes on the exact current PR head. Visual/manual acceptance is reserved for the late QA/polish sprint.
- GitHub Actions validates the repository and each app's frontend build, API tests and Prisma schema.

## Start all five apps locally

Requirements: Node.js 22+, npm 10+, Docker with Compose.

1. Start PostgreSQL and create the five isolated schemas:

   ```bash
   docker compose up -d postgres
   ```

2. In each app backend, copy `.env.example` to `.env`. The examples target the shared local `persian_suite` database with one isolated PostgreSQL schema per app.

3. Install dependencies in each app's `frontend` and `backend` directories (`npm install`).

4. Start all ten frontend/API development servers from the repository root:

   ```bash
   npm run dev
   ```

   The root orchestrator starts all five APIs and all five Vite servers, prefixes their logs, and stops the group with Ctrl+C. To run one app only, follow its README.

5. Check API liveness at `/api/health` and actual PostgreSQL readiness at `/api/health/ready` for each API.

To stop PostgreSQL:

```bash
docker compose down
```

To remove the local database volume as well (destructive):

```bash
docker compose down -v
```

## Repository map

- `apps/<app>/frontend` — independent React/Vite application.
- `apps/<app>/backend` — independent Express API and Prisma schema.
- `apps/<app>/backend/test` — Node.js API tests.
- `apps/<app>/design/figma` — app-specific Figma design handoff and canonical file reference.
- `infrastructure/postgres` — PostgreSQL initialization for isolated app schemas.
- `scripts/dev.mjs` — cross-platform local process orchestrator.
- `docs/` — architecture, roadmap, sprint records, and handoff.
- `.github/workflows/` — CI automation.

The current Sprint 1 foundation includes starter landing pages, API liveness and database readiness endpoints, app-specific Prisma schema drafts, OpenAPI descriptions and API tests. Database-backed repositories, migrations, authentication and complete customer journeys are subsequent milestones.

## Project status

Sprint 1 engineering foundations are complete. Five Figma file identities and canonical URLs are metadata-verified; page/layer inspection, redesign, visual verification and user acceptance remain open. See [PROJECT_STATE.md](PROJECT_STATE.md), [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md), [docs/SPRINT_STATUS.md](docs/SPRINT_STATUS.md), and [the ChatGPT handoff](docs/CHATGPT_HANDOFF.md).

## License

MIT. See [LICENSE](LICENSE).
