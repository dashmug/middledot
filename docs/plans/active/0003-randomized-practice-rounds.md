# Plan: Randomized Practice Rounds

## Context

Spec: [../../specs/0003-randomized-practice-rounds.md](../../specs/0003-randomized-practice-rounds.md)

The app currently transitions from table selection to a static single prompt. This change adds the first real practice loop with randomized queues, mistake retry, and easy/medium/hard multiple-choice rounds.

The next change inserts a practice mode chooser after table selection. The existing with-choices path stays intact, while a new without-choices path adds a typed-answer round that keeps the same retry, review, progress, and attempt-counting rules.

## Scope

- Add pure practice-round logic for shuffling, queue advancement, round progression, and choice generation.
- Use plain `Math.random` in production through injectable random functions.
- Update the React practice UI to show one question at a time.
- Add answer buttons and supportive retry feedback.
- Record missed questions and ask them again before moving to the next difficulty.
- Add completion state after hard round.
- Expand multiplicands to `0` through `12` while keeping table choices `1` through `12`.
- Add a subtle per-session progress bar toward the 39 base facts for the selected table.
- Make the progress bar reflect remaining required questions so pending review questions prevent full progress.
- Track correct attempts and total attempts for the active table and show a rounded percentage on completion.
- Apply the design-review polish pass: larger task area, secondary back navigation, centered round context, and non-overlapping portrait decoration.
- Add a practice mode chooser between table selection and practice start.
- Preserve the current with-choices easy/medium/hard progression behind the chooser.
- Add a without-choices typed mode with a numeric input field, submit button, single randomized round, same-round review, and a 13-fact base progress total.
- Update component/unit and Playwright tests.

## Files Expected To Change

- `src/features/practice/practiceRound.ts`
- `src/features/practice/practiceRound.test.ts`
- `src/features/practice/PracticePlaceholder.tsx`
- `src/app/App.test.tsx`
- `src/styles/global.css`
- `tests/e2e/tablet-smoke.spec.ts`
- `docs/specs/0003-randomized-practice-rounds.md`
- `docs/plans/active/0003-randomized-practice-rounds.md`

## Tasks

- [x] Task: Add pure round logic
  - Acceptance: shuffle, queue advancement, round progression, and choices are exported as typed functions.
  - Verify: `make test`
  - Files: `src/features/practice/practiceRound.ts`, `src/features/practice/practiceRound.test.ts`
- [x] Task: Wire practice UI
  - Acceptance: choosing a table starts easy round, correct answers advance questions, wrong answers keep the same question active, and completion offers neutral navigation back to the table picker.
  - Verify: `make test`
  - Files: `src/features/practice/PracticePlaceholder.tsx`, `src/app/App.test.tsx`
- [x] Task: Style and browser flow
  - Acceptance: answer choices are tablet-friendly and Playwright covers the chooser-to-answer flow.
  - Verify: `make test-e2e`
  - Files: `src/styles/global.css`, `tests/e2e/tablet-smoke.spec.ts`
- [x] Task: Full validation
  - Acceptance: full harness validation passes.
  - Verify: `make validate`
  - Files: none expected
- [x] Task: Expand multiplicands and show session progress
  - Acceptance: each round contains multiplicands `0` through `12`; practice displays progress from 0 of 39 to 39 of 39; wrong answers do not advance progress.
  - Verify: `make test`
  - Files: `src/features/practice/practiceRound.ts`, `src/features/practice/practiceRound.test.ts`, `src/features/practice/PracticePlaceholder.tsx`, `src/app/App.test.tsx`, `src/styles/global.css`
- [x] Task: Validate progress flow on tablet
  - Acceptance: Playwright sees the progress indicator during the chooser-to-answer flow.
  - Verify: `make test-e2e`
  - Files: `tests/e2e/tablet-smoke.spec.ts`
- [x] Task: Add same-round missed-question review
  - Acceptance: wrong answers keep the current question active, record the multiplicand once, and ask recorded missed questions again before advancing to the next difficulty.
  - Verify: `make test`
  - Files: `src/features/practice/practiceRound.ts`, `src/features/practice/practiceRound.test.ts`, `src/features/practice/PracticePlaceholder.tsx`, `src/app/App.test.tsx`
- [x] Task: Show completion attempt percentage
  - Acceptance: each answer tap updates active-session correct/total attempts; completion shows a rounded percentage; starting another table resets attempts.
  - Verify: `make test`
  - Files: `src/features/practice/PracticePlaceholder.tsx`, `src/app/App.test.tsx`, `src/styles/global.css`, `docs/specs/0003-randomized-practice-rounds.md`
- [x] Task: Apply design-review layout polish
  - Acceptance: practice question/answers occupy more of the 4:3 card; round label is grouped with the task; back navigation is secondary-sized; portrait landing copy is not covered by decoration.
  - Verify: `make test-e2e`
  - Files: `src/styles/global.css`, `tests/e2e/tablet-smoke.spec.ts`, `docs/specs/0003-randomized-practice-rounds.md`
- [x] Task: Make progress retry-aware
  - Acceptance: pending review questions keep progress below full progress; progress reaches full only after no current questions and no review questions remain; progress max includes pending retry obligations.
  - Verify: `make test`
  - Files: `src/features/practice/practiceRound.ts`, `src/features/practice/practiceRound.test.ts`, `src/app/App.test.tsx`, `docs/specs/0003-randomized-practice-rounds.md`
- [x] Task: Add practice mode chooser and mode-aware round logic
  - Acceptance: after table selection the app offers with choices and without choices; practice logic supports a single typed without-choices round with a 13-fact base total while preserving the existing with-choices easy/medium/hard path and retry/review rules.
  - Verify: `make test`
  - Files: `src/features/practice/practiceRound.ts`, `src/features/practice/practiceRound.test.ts`, `src/features/practice/PracticePlaceholder.tsx`, `src/app/App.test.tsx`
- [x] Task: Wire typed-answer practice UI
  - Acceptance: without-choices mode renders one numeric input field plus a submit button, records attempts on submit, keeps the same question active after incorrect answers, advances after correct answers, and shows mode-appropriate completion copy.
  - Verify: `make test`
  - Files: `src/features/practice/PracticePlaceholder.tsx`, `src/app/App.test.tsx`, `src/styles/global.css`
- [x] Task: Cover both practice modes on tablet
  - Acceptance: Playwright covers the chooser flow and representative answer flow for both with-choices and without-choices modes.
  - Verify: `make test-e2e`
  - Files: `tests/e2e/tablet-smoke.spec.ts`
- [x] Task: Re-run full validation
  - Acceptance: the new mode passes the full local validation gate without regressing the with-choices path.
  - Verify: `make validate`
  - Files: none expected

## Validation

- `make test`
- `make test-e2e`
- `make validate`

## Decision Log

- 2026-04-23: Incorrect answers ask the student to try again and keep the current question active.
- 2026-04-25: Incorrect answers also record the question for a same-round review before the next difficulty starts.
- 2026-04-23: Hard-round completion congratulates the student and offers neutral navigation back to the table picker.
- 2026-04-25: The table-switch action uses neutral copy and styling so it does not read as a danger action.
- 2026-04-23: Production randomness uses `Math.random`; logic accepts injected random sources for tests.
- 2026-04-25: Multiplicands are `0` through `12`; table choices remain `1` through `12`.
- 2026-04-25: Session progress is shown as a subtle progress bar toward the 39 base facts.
- 2026-04-26: Progress reflects remaining required questions; pending review questions prevent full progress.
- 2026-04-25: Completion percentage is based on correct answer taps divided by total answer taps for the active table session.
- 2026-04-25: Design-review polish prioritizes the practice task over secondary navigation and prevents portrait decoration overlap.
- 2026-05-04: Table selection now branches to with-choices and without-choices practice modes.
- 2026-05-04: Without-choices mode is one typed round with same-round review, not an easy/medium/hard progression.
- 2026-05-04: Without-choices mode uses a numeric input field with a separate submit button.
- 2026-05-04: Without-choices mode uses a 13-fact base progress total.

## Progress Log

- 2026-04-23: Plan created.
- 2026-04-23: Added pure round/choice logic with deterministic tests.
- 2026-04-23: Wired easy/medium/hard practice UI with retry-on-wrong behavior.
- 2026-04-23: Shortened incorrect feedback to `Try again.` and removed extra practice instruction copy.
- 2026-04-23: Replaced plain multiplication `x` notation with the `&times;` HTML entity in rendered prompts.
- 2026-04-25: Removed trailing `= ?` text from the question prompt.
- 2026-04-25: Removed the separate selected-table heading from the playing screen.
- 2026-04-23: `make validate` passed.
- 2026-04-25: Expanded each round to multiplicands `0` through `12`.
- 2026-04-25: Added a session-local progress bar from 0 of 39 to 39 of 39.
- 2026-04-25: Removed visible progress label/count text and softened the progress bar styling.
- 2026-04-25: Added requirement to ask missed questions again before advancing difficulty.
- 2026-04-25: Clarified that review questions can add extra required correct answers beyond the 39 base facts.
- 2026-04-25: Implemented same-round missed-question review and `npm run validate` passed.
- 2026-04-25: Added requirement to show correct-attempt percentage after finishing a table.
- 2026-04-25: Implemented completion correct-attempt percentage and `npm run validate` passed.
- 2026-04-25: Applied design-review layout polish and `npm run validate` passed.
- 2026-04-25: `npm run validate` passed.
- 2026-04-26: Added task to make progress retry-aware so full progress only appears after all review questions are cleared.
- 2026-04-26: Implemented retry-aware progress and `npm run validate` passed.
- 2026-05-04: Updated scope and tasks for the post-table practice mode chooser and typed-answer mode.
- 2026-05-04: Implemented the practice mode chooser and the typed without-choices flow.
- 2026-05-04: Added component coverage for chooser, with-choices, and without-choices practice paths.
- 2026-05-04: Added Playwright coverage for representative with-choices and without-choices tablet flows.
- 2026-05-04: `npm run validate` passed after formatting the changed files with `npx oxfmt`.

## Follow-Up Debt

- Future spec needed for score/progress, persistence, richer completion summary, and long-term spaced repetition.
