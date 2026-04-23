# Architecture

The v0.1 architecture favors a boring, legible frontend topology so agents can add features consistently.

## Stack

- TypeScript
- React
- Vite
- Vitest and React Testing Library
- Playwright for tablet browser checks
- Oxlint for linting
- Oxfmt for formatting

## Source Topology

- `src/app/`: app shell, composition, providers, route-level structure.
- `src/features/`: user-facing product feature slices.
- `src/shared/`: shared UI, utilities, types, and test helpers.
- `src/styles/`: global styles and design tokens.
- `tests/e2e/`: Playwright flows and browser smoke tests.
- `scripts/`: repository maintenance and validation scripts.

## Dependency Direction

- `src/app` may compose features and shared modules.
- `src/features` may depend on `src/shared` and `src/styles`.
- `src/shared` must not depend on feature modules.
- `src/styles` must not import application logic.

For v0.1 these boundaries are documented rather than enforced by a custom structural linter. If agents repeatedly violate them, promote the rule into `scripts/validate-harness.mjs` or a dedicated architecture check.

## State And Persistence

No durable game state exists yet. Future persistence should be local-first unless a later spec justifies sync. Any backend, account, analytics, or cross-device progress feature requires a spec and privacy review.

## Implementation Bias

- Prefer explicit types and simple functions.
- Prefer feature-local code until reuse is real.
- Avoid broad abstractions before the second concrete use.
- Keep components accessible by default.
- Do not add dependencies without a spec or clear maintenance reason.
