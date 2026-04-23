# Middle Dot

Middle Dot is a tablet-friendly multiplication practice game for primary school students. The project is intentionally bootstrapped with a harness for agentic, spec-driven development before the full game is built.

## Quick Start

```sh
npm install
npm run dev
```

## Core Commands

- `npm run dev` starts the Vite development server.
- `npm run build` typechecks and builds the app.
- `npm run typecheck` runs TypeScript checks.
- `npm run lint` runs Oxlint.
- `npm run format:check` checks formatting with Oxfmt.
- `npm run test` runs Vitest unit/component tests.
- `npm run test:e2e` runs Playwright tablet smoke tests.
- `npm run validate:harness` checks repository harness invariants.
- `npm run validate` runs the full local validation sequence.

## Make Shortcuts

Common commands also have Makefile shortcuts:

- `make dev`
- `make test`
- `make lint`
- `make format-check`
- `make validate`

## Agentic Development

Start with [AGENTS.md](AGENTS.md), then use [docs/INDEX.md](docs/INDEX.md) to find product, architecture, design, testing, privacy, spec, and plan guidance.

Future feature work should begin with a spec in `docs/specs/` and, for non-trivial changes, an execution plan in `docs/plans/active/`.
