# Persian Web Suite

A monorepo containing five independent, Persian-first, RTL web applications built with JavaScript across the frontend and backend.

## Applications

| Application | Concept | Primary workflows |
|---|---|---|
| Restaurant (چاشنی) | Restaurant ordering and management | Menu, reservations, orders, kitchen operations |
| Café (کافه‌نگار) | QR-first café experience | Table menus, customization, barista queue |
| Bookstore (کتاب‌خانه) | Online bookstore | Catalog, discovery, cart, reviews, inventory |
| Fashion (پوشاک) | Fashion commerce | Collections, variants, cart, campaigns |
| Events (رویدادینو) | Events and ticketing | Discovery, booking, seat selection, check-in |

## Engineering principles

- JavaScript only: React + Vite in the browser; Node.js + Express on the server.
- Each application owns its frontend, backend, domain model, API, database schema, styles, tests, and documentation.
- Shared code is limited to genuinely cross-cutting infrastructure; no shared business UI or domain logic.
- Persian is the primary product language. All applications must support RTL correctly, including responsive layouts and accessible interactions.
- Changes are developed in focused branches and reviewed through pull requests. No pull request is merged without maintainer approval.
- GitHub Actions is the source of truth for automated validation.

## Repository map

- `apps/<app>/frontend` — independent React application.
- `apps/<app>/backend` — independent Express API.
- `apps/<app>/tests` — application-level and end-to-end tests.
- `docs/` — architecture, roadmap, sprint records, and handoff.
- `.github/workflows/` — CI automation.

## Project status

The project is in Sprint 0 (engineering foundation). See [PROJECT_STATE.md](PROJECT_STATE.md), [ROADMAP.md](docs/ROADMAP.md), and [the ChatGPT handoff](docs/CHATGPT_HANDOFF.md).

## Getting started

Application-specific setup instructions will be added as each application is scaffolded in Sprint 1. See each app's README.

## License

MIT. See [LICENSE](LICENSE).
