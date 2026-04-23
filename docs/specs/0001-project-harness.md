# Spec 0001: Project Harness

## Problem

The repository needs a v0.1 harness so future agents can build Middle Dot through specs, plans, tests, and repository-local guidance instead of relying on chat history.

## Users

- Future coding agents.
- Human project owner.
- Future contributors reviewing product, privacy, architecture, or quality decisions.

## Goals

- Create a short agent entry point.
- Create navigable docs as the source of truth.
- Establish TypeScript, React, Vite, Oxlint, Oxfmt, Vitest, and Playwright.
- Add a minimal tablet-friendly app placeholder.
- Add harness validation and local quality commands.
- Document privacy, child safety, tablet UX, and spec-driven workflows.

## Non-Goals

- Implementing the full multiplication game.
- Adding accounts, analytics, backend services, or persistence.
- Finalizing game mechanics or pedagogy.

## User Journeys

- An agent can read `AGENTS.md`, follow links to the relevant docs, and know how to validate work.
- A future feature starts with a spec and plan rather than direct implementation.
- A reviewer can inspect docs to understand current constraints and open questions.

## Functional Requirements

- The repo has a minimal Vite React TypeScript app.
- The repo has command scripts for dev, build, typecheck, lint, format check, tests, e2e, harness validation, and full validation.
- The repo has spec, plan, and ADR templates.
- The repo has a harness validation script.

## Accessibility Requirements

- Placeholder UI uses semantic HTML.
- Primary controls meet the 56px touch target baseline.
- Focus styles are visible.
- Reduced motion preferences are respected.

## Child-Safety And Privacy Requirements

- No ads, trackers, accounts, analytics, or PII.
- Future data collection requires an approved spec and privacy review.

## Acceptance Criteria

- `AGENTS.md` exists and stays short.
- Required docs and templates exist.
- `npm run validate:harness` passes.
- The app skeleton has at least one unit/component test.
- Playwright has a tablet smoke test.

## Test Plan

- Run `npm run validate:harness`.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`, and `npm run test:e2e` when dependencies and browsers are installed.

## Analytics And Telemetry

None.

## Open Questions

- What should the first playable multiplication mode be?
- Should progress be stored only on-device for v1?
- Which adult configuration features are necessary first?

## Out Of Scope

- Real gameplay.
- Spaced repetition implementation.
- Progress dashboards.
- Backend services.
