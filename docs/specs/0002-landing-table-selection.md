# Spec 0002: Landing Table Selection

## Objective

Allow a student to choose which multiplication table they want to practice from the landing page. Selecting a table starts a table-specific practice screen immediately, while scoring, answer handling, persistence, and progression remain for later specs.

Success means a tablet user can clearly see number-only choices from 1 to 12, tap one, and immediately land in a practice state for that table.

## Tech Stack

- TypeScript
- React
- Vite
- Vitest and React Testing Library
- Playwright
- Oxlint
- Oxfmt

## Commands

- Dev: `make dev`
- Build: `make build`
- Typecheck: `make typecheck`
- Lint: `make lint`
- Format check: `make format-check`
- Unit/component tests: `make test`
- Tablet e2e tests: `make test-e2e`
- Harness validation: `make validate-harness`
- Full validation: `make validate`

## Project Structure

- `src/app/`: app shell and composition.
- `src/features/practice/`: practice setup UI for this feature.
- `src/shared/ui/`: reusable touch-friendly UI primitives.
- `src/styles/`: global tokens and layout styles.
- `tests/e2e/`: Playwright tablet smoke and flow tests.
- `docs/specs/`: feature specifications.
- `docs/plans/`: implementation plans for non-trivial work.

## Code Style

Prefer small typed React components, named exports, semantic HTML, and accessible labels.

```tsx
type TableChoiceProps = {
  tableNumber: number;
  isSelected: boolean;
  onSelect: (tableNumber: number) => void;
};

export function TableChoice({ tableNumber, isSelected, onSelect }: TableChoiceProps) {
  return (
    <button type="button" aria-pressed={isSelected} onClick={() => onSelect(tableNumber)}>
      {tableNumber}
    </button>
  );
}
```

## Problem

The current landing page is only a placeholder. Students need a clear first action before practice begins: choosing the multiplication table they want to work on.

## Users

- Primary: students aged roughly 7-11 using a tablet.
- Secondary: adults observing or guiding a practice session.

## Goals

- Show choices for every multiplication table from 1 to 12.
- Let the user choose one table.
- Start a table-specific practice screen immediately after selection.
- Keep the interaction large, touch-friendly, and accessible.
- Keep this as a first practice entry only; do not implement answer handling, progression, or scoring yet.

## Non-Goals

- Answer handling.
- Multi-question progression.
- Scoring, streaks, timers, or progress.
- Saving the selected table across page reloads.
- Adult configuration, profiles, analytics, or backend behavior.

## User Journeys

- A student opens the landing page and sees a prompt to choose a multiplication table.
- The student taps a number from 1 to 12.
- The app immediately shows a practice screen for that multiplication table.
- The practice screen shows the selected table and a first simple prompt.
- The student can return to table selection and choose a different table.

## Functional Requirements

- Render exactly 12 table choices for numbers 1 through 12.
- Each choice must use a clear accessible name such as `Choose 7 times table`.
- Visually show each table choice as a number only.
- Default state must not preselect a table.
- Selecting a table immediately replaces the landing chooser with a table-specific practice screen.
- The practice screen must show a table-specific prompt such as `7 &times; 1`.
- The practice screen must provide a neutral, non-danger navigation action back to table selection.
- Replace harness-placeholder copy with setup-oriented product copy.
- Do not store the selected table outside component state.

## Accessibility Requirements

- Choices must be operable with touch, pointer, and keyboard.
- Touch targets must remain at least 56px high.
- The immediate transition must be understandable by heading and visible copy, not color alone.
- Use semantic button controls unless there is a strong reason not to.
- Focus states must remain visible.
- The table chooser must work in tablet portrait and landscape layouts.

## Child-Safety And Privacy Requirements

- No personal data is collected.
- No analytics or telemetry is added.
- No ads, social sharing, or external network calls are added.
- Feedback copy should be encouraging and non-shaming.

## Boundaries

- Always: keep table choices within 1 through 12.
- Always: add or update tests for the selector behavior.
- Always: preserve tablet-friendly touch targets and accessible labels.
- Ask first: persisting the selected table, adding answer handling, adding animations, or changing the game structure.
- Never: collect student data, add trackers, add accounts, or implement scoring/progression without a spec.

## Acceptance Criteria

- The landing page displays table choices 1 through 12.
- Choices are visually displayed as numbers only.
- Tapping/clicking a choice immediately shows a practice screen for that table.
- The practice screen shows the selected table and a first prompt.
- The practice screen lets the user return to table selection.
- Component tests verify rendering, immediate transition, and changing tables.
- Playwright verifies the chooser-to-practice flow in tablet viewport coverage.
- `make validate` passes.

## Testing Strategy

- Unit/component test: render all 12 table choices.
- Unit/component test: selecting a table starts the practice screen.
- Unit/component test: returning to selection allows choosing another table.
- E2E test: tablet smoke flow selects a table and observes the practice heading/prompt.
- Manual check: portrait and landscape layouts remain usable.

## Test Plan

- Run `make test`.
- Run `make test-e2e`.
- Run `make validate`.

## Analytics And Telemetry

None.

## Resolved Questions

- Selecting a table starts practice immediately; there is no separate start button.
- Table choices are shown visually as numbers only.

## Out Of Scope

- Answer handling.
- Persistence.
- Progress tracking.
- Adult controls.
- Multi-question generation.
