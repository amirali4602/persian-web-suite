# Persian Web Suite

A monorepo containing five independent, Persian-first, RTL web applications built with JavaScript across the frontend and backend.

## Applications

| Application | Concept | Frontend | API |
|---|---|---:|---:|
| Restaurant (چاشنی) | Restaurant ordering and management | 5173 | 41001 |
| Café (کافه‌نگار) | QR-first café experience | 5174 | 41002 |
| Bookstore (کتاب‌خانه) | Online bookstore | 5175 | 41003 |
| Fashion (پوشاک) | Fashion commerce | 5176 | 41004 |
| Events (رویدادینو) | Events and ticketing | 5177 | 41005 |

## Engineering principles

- JavaScript only: React + Vite in the browser; Node.js + Express on the server.
- PostgreSQL + Prisma schemas are independent per app.
- Each application owns its frontend, backend, domain model, API, database schema, styles, tests, and documentation.
- Shared code is limited to genuinely cross-cutting infrastructure; no shared business UI or domain logic.
- Persian is the primary product language. All applications support RTL document direction and responsive layouts.
- Changes are developed in focused branches and reviewed through pull requests. No pull request is merged without maintainer approval.
- GitHub Actions validates the repository and each app's frontend build, API tests and Prisma schema.

## Repository map

- `apps/<app>/frontend` — independent React/Vite application.
- `apps/<app>/backend` — independent Express API and Prisma schema.
- `apps/<app>/backend/test` — Node.js API tests.
- `apps/<app>/design/figma` — app-specific Figma design handoff and canonical file reference.
- `docs/` — architecture, roadmap, sprint records, and handoff.
- `.github/workflows/` — CI automation.

## Run an application

Each frontend and backend has its own dependencies. In separate terminals:

```bash
cd apps/restaurant/backend
cp .env.example .env
npm install
npm run dev
```

```bash
cd apps/restaurant/frontend
npm install
npm run dev
```

Change `restaurant` to `cafe`, `bookstore`, `fashion`, or `events` for another app. Each backend uses its own port and database name; see the app README and backend `.env.example`.

The current Sprint 1 foundation includes starter landing pages, API health/metadata endpoints, app-specific Prisma schema drafts, OpenAPI descriptions and API smoke tests. Database-backed repositories, migrations, authentication and complete customer journeys are subsequent milestones.

## Project status

Sprint 1 foundations are under development. See [PROJECT_STATE.md](PROJECT_STATE.md), [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md), [docs/SPRINT_STATUS.md](docs/SPRINT_STATUS.md), and [the ChatGPT handoff](docs/CHATGPT_HANDOFF.md).

## License

MIT. See [LICENSE](LICENSE).
