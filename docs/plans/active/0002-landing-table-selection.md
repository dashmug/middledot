# Plan: Landing Table Selection

## Context

Spec: [../../specs/0002-landing-table-selection.md](../../specs/0002-landing-table-selection.md)

The current landing page is a harness placeholder. This plan replaces it with a number-only table chooser and a minimal table-specific practice state.

## Scope

- Add 1-12 multiplication table choices to the landing page.
- Selecting a table immediately shows a practice screen for that table.
- Add a way to return to table selection.
- Update component and Playwright tests.
- Preserve child-safety, tablet touch targets, and no data collection.

## Files Expected To Change

- `src/features/practice/PracticePlaceholder.tsx`
- `src/app/App.test.tsx`
- `src/styles/global.css`
- `tests/e2e/tablet-smoke.spec.ts`
- `docs/specs/0002-landing-table-selection.md`

## Steps

1. Replace placeholder actions with a typed table chooser.
2. Add local state for the selected table and render a practice state immediately after selection.
3. Add accessible labels and number-only visible button text.
4. Update styles for the chooser grid and practice panel.
5. Update component and e2e tests.
6. Run validation.

## Validation

- `make test`
- `make test-e2e`
- `make validate`

## Decision Log

- 2026-04-23: User confirmed table selection starts practice immediately.
- 2026-04-23: User confirmed table choices should be shown visually as numbers only.

## Progress Log

- 2026-04-23: Plan created.
- 2026-04-23: Implemented number-only chooser, immediate practice state, and behavior tests.

## Follow-Up Debt

- Future spec needed for answer handling, progression, scoring, and persistence.
