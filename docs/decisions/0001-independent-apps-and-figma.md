# ADR 0001: Independent applications and per-app Figma files

- Status: Accepted
- Date: 2026-12-27

## Context
The portfolio consists of five distinct university projects. A shared UI/domain template would make them look and behave like one product with superficial reskins.

## Decision
Each application owns its frontend, backend, database schema, business logic, tests, brand and design system. Shared code is restricted to generic engineering infrastructure.

Each application must also have its own editable Figma design file. Canonical URL and design handoff live in that application's `design/figma/README.md`; approved exports and tokens remain app-local. A single shared Figma file is not an acceptable substitute.

## Consequences
More independent design and implementation work is required, but the result has clearer product identities, stronger portfolio value and simpler domain ownership. Sprint 1 completion is gated on all five distinct Figma files and reviewed key flows.
