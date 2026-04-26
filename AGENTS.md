# Middle Dot Agent Guide

Middle Dot is a tablet-first multiplication practice game for primary school students. This repo is built for agentic, spec-driven development.

## Commands

- Install: `npm install`
- Common shortcuts: `make dev`, `make test`, `make lint`, `make validate`
- Dev server: `npm run dev`
- Build: `npm run build`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint` (Oxlint)
- Unit/component tests: `npm run test`
- Tablet e2e tests: `npm run test:e2e`
- Harness checks: `npm run validate:harness`
- Full local validation: `npm run validate`

## Source Of Truth

- Start at [docs/INDEX.md](docs/INDEX.md).
- Product intent: [docs/PRODUCT.md](docs/PRODUCT.md)
- Architecture topology: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Design system: [docs/DESIGN.md](docs/DESIGN.md)
- Testing strategy: [docs/TESTING.md](docs/TESTING.md)
- Harness rules: [docs/HARNESS.md](docs/HARNESS.md)
- Specs: [docs/specs/INDEX.md](docs/specs/INDEX.md)
- Plans: [docs/plans/INDEX.md](docs/plans/INDEX.md)

## Required Workflow

1. Read the relevant spec and plan before changing code.
2. Define the concrete success conditions from the task, spec, and existing tests before implementation.
3. If no spec exists for product behavior, create or update one before implementation.
4. Reuse existing patterns before adding new abstractions, helpers, or dependencies.
5. Keep changes small, typed, tested, and aligned with `src/app`, `src/features`, `src/shared`, and `src/styles`.
6. Run the strongest relevant validation before finishing; prefer `npm run validate` when dependencies are installed.
7. Update docs when behavior, architecture, commands, or constraints change.
8. If blocked after checking repo context, stop and report the blocker, safest default, and next concrete step.

## Non-Negotiables

- Child safety first: no ads, dark patterns, social sharing, or unnecessary PII.
- Do not collect student names, emails, locations, school data, or persistent identifiers without an approved spec.
- Tablet accessibility matters: large touch targets, readable contrast, portrait and landscape support.
- Do not silently invent requirements. Record open questions in the spec and ask when the answer changes behavior.
- Keep this file short. Promote durable detail into docs or mechanical checks.

## Confusion Protocol

When docs, code, and task instructions conflict, stop and surface the conflict. State the options, identify the safest default, and ask for direction if the choice affects product behavior, privacy, architecture, or user data.
