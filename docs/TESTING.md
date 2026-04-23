# Testing

Testing is part of the harness. Agents should add tests as behavior becomes real.

## Commands

- `make validate`: shortcut for the full local validation gate.
- `npm run typecheck`: TypeScript correctness.
- `npm run lint`: Oxlint static checks.
- `npm run format:check`: Oxfmt formatting check.
- `npm run test`: Vitest unit/component tests.
- `npm run test:e2e`: Playwright tablet browser tests.
- `npm run validate:harness`: repository harness invariants.
- `npm run validate`: full local validation.

## Test Types

- Unit tests: pure logic such as answer checking, table selection, or spaced repetition scoring.
- Component tests: UI states, accessible names, feedback messages, and touch controls.
- E2E tests: critical tablet flows across portrait and landscape.
- Accessibility checks: semantic structure, keyboard reachability, focus state, contrast, and reduced motion.
- Visual checks: useful later when the game UI stabilizes.

## Browser QA Baseline

The Playwright baseline uses iPad portrait and landscape projects. Future game specs should include tablet acceptance criteria and add tests for both orientations when layout behavior matters.

## Validation Expectations

Run the smallest useful loop while developing. Before completing a feature, run `npm run validate` when dependencies and browsers are installed. If Playwright browsers are not installed, record that gap in the final handoff.
