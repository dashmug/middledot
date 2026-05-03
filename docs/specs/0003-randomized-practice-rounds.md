# Spec 0003: Randomized Practice Rounds

## Objective

Build the first real practice loop after a student chooses a multiplication table. The app should next ask the student whether they want to practice with choices or without choices. The with-choices path should keep the existing one-question-at-a-time randomized multiple-choice rounds, while the without-choices path should use the same retry, review, progress, and attempt-counting mechanics with a typed numeric answer instead of answer buttons.

Success means a student can choose a table, choose a practice mode, and then complete a randomized session for that table. In with-choices mode, the student retries mistakes immediately, clears same-round review questions, and advances from easy to medium to hard after clearing all multiplicands and missed-question reviews correctly. In without-choices mode, the student types answers into a number field, submits each answer with a button, retries mistakes immediately, clears same-round review questions, and completes one typed round after clearing all multiplicands and missed-question reviews correctly.

## Assumptions For Review

- Multiplicands are the numbers `0` through `12`.
- A selected table of `7` produces questions `7 &times; 0` through `7 &times; 12`.
- After choosing a table, the student chooses either with choices or without choices before practice starts.
- Each round starts with all multiplicands shuffled once.
- A wrong answer keeps the same multiplicand active until the student answers it correctly.
- A correct answer removes that occurrence from the queue.
- A wrong answer also records that multiplicand for a same-round review before the next difficulty starts.
- A recorded review multiplicand is asked once more after the main round queue is cleared.
- Easy round has 2 choices, medium has 3 choices, and hard has 4 choices.
- With-choices mode has 39 base facts across the session: 13 multiplicands across 3 rounds.
- Without-choices mode has 13 base facts across the session: 13 multiplicands across 1 typed round.
- Missed-question review can add extra required correct answers before a difficulty is considered cleared.
- Choices always include the correct answer.
- Choices are shown in randomized order.
- “Close enough” choices should prefer nearby products from the same table, such as neighboring multiplicands, before falling back to nearest non-negative values.
- Without-choices mode uses a numeric input field plus a submit button as the only answer-entry controls.
- Use plain `Math.random` in production with dependency injection for deterministic tests.
- Required-question session progress is shown visually, but no score, timer, persistence, profile, analytics, or long-term progress tracking is included in this spec.
- Correct attempts and total attempts are tracked only for the active table session and shown as a rounded percentage on completion.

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

- `src/features/practice/`: practice UI, round state, and game logic for this feature.
- `src/shared/ui/`: reusable touch-friendly controls if needed.
- `src/styles/`: global styles for question and answer layouts.
- `src/app/App.test.tsx`: component behavior tests.
- `tests/e2e/`: tablet flow tests.
- `docs/specs/`: feature specifications.
- `docs/plans/`: execution plans.

## Code Style

Prefer pure, testable functions for round and choice generation, with React components consuming those functions.

```ts
export type PracticeMode = "withChoices" | "withoutChoices";
export type PracticeRound = "easy" | "medium" | "hard";

export type PracticeQuestion = {
  table: number;
  multiplicand: number;
  choices: number[];
  correctAnswer: number;
};

export function answerQuestion(queue: number[], isCorrect: boolean) {
  return isCorrect ? queue.slice(1) : queue;
}
```

## Problem

The current flow starts practice immediately after table selection and only supports multiple-choice rounds. Students need a choice between the existing supported multiple-choice progression and a no-choices mode that focuses on recall by typing the answer, while preserving the same supportive retry and review behavior.

## Users

- Primary: students aged roughly 7-11 practicing one multiplication table on a tablet.
- Secondary: adults observing or guiding practice.

## Goals

- Ask the student to choose with choices or without choices after selecting a table.
- Ask one question at a time for the selected table.
- Randomize multiplicand order for each round.
- Include all multiplicands `0` through `12` in each round.
- Keep missed multiplicands active until the student answers correctly.
- Remember missed multiplicands and ask them once more before moving to the next difficulty or completion.
- Clear correctly answered multiplicands from the current queue.
- Progress from easy to medium to hard only after each full with-choices round and any missed-question review items are cleared.
- Increase multiple-choice count by round: 2, then 3, then 4 in with-choices mode.
- Support a without-choices mode that uses one typed round with a numeric input field and submit button.
- Generate answer choices close enough to the correct answer to be meaningful.
- Show a subtle progress bar for the selected table's current required-question session progress in either practice mode.
- Show a supportive completion percentage based on correct attempts divided by total attempts.
- Make the active practice card feel intentionally composed inside the 4:3 game surface.
- Keep feedback encouraging and non-shaming.

## Non-Goals

- Scoring, streaks, grades, timers, or leaderboards.
- Saving progress across reloads.
- Adaptive spaced repetition beyond same-round missed-question review.
- Adult dashboards, profiles, accounts, analytics, or backend services.
- Sound effects or animation beyond existing UI affordances.

## User Journeys

- A student chooses the `7` table.
- The app shows a practice mode chooser with with choices and without choices.
- If the student chooses with choices, the easy round starts with the thirteen multiplicands in random order.
- The app shows one question, such as `7 &times; 8`, with two choices.
- If the student chooses the correct answer, the next queued question appears.
- If the student chooses a wrong answer, the app asks the student to try again and keeps multiplicand `8` active.
- After the student answers the missed multiplicand correctly, the main queue continues.
- Before the easy round can finish, the app asks multiplicand `8` once more as review.
- When the easy queue and any review questions are cleared, the medium round starts with a new randomized queue and three choices per question.
- When the medium queue is cleared, the hard round starts with a new randomized queue and four choices per question.
- If the student chooses without choices, a single typed round starts with the thirteen multiplicands in random order.
- The app shows one question, such as `7 &times; 8`, with a numeric input field and submit button.
- If the student submits the correct typed answer, the next queued question appears.
- If the student submits a wrong typed answer, the app asks the student to try again and keeps multiplicand `8` active.
- After the student submits the missed multiplicand correctly, the main queue continues.
- Before the typed round can finish, the app asks multiplicand `8` once more as review.
- When the hard with-choices round or the typed without-choices round is cleared, the app shows a completion message and lets the student navigate back to the table picker.
- The completion message includes the percentage of answer attempts that were correct during that table session.

## Functional Requirements

- After a table is chosen, the app must show a practice mode chooser before practice starts, as an extension of [0002-landing-table-selection.md](0002-landing-table-selection.md).
- The practice mode chooser must offer exactly two options: with choices and without choices.
- The app must maintain a selected practice mode for the active table session.
- In with-choices mode, the app must maintain a current round: `easy`, `medium`, or `hard`.
- The app must maintain a current queue of multiplicands.
- The app must maintain a same-round review queue of multiplicands missed during the main queue.
- Each with-choices round and the without-choices typed round must initialize with a randomized permutation of `0` through `12`.
- The current question must be based on the first multiplicand in the queue.
- A correct answer in the main queue must remove the current multiplicand and advance to the next main queue item.
- A correct answer in the review queue must remove the current review multiplicand and advance to the next review item.
- An incorrect answer must keep the current multiplicand active and must not advance to the next queue item.
- An incorrect answer in the main queue must add the current multiplicand to the review queue once.
- An incorrect answer in the review queue must keep the same review question active until correct.
- In with-choices mode, easy questions must show exactly 2 answer choices.
- In with-choices mode, medium questions must show exactly 3 answer choices.
- In with-choices mode, hard questions must show exactly 4 answer choices.
- In with-choices mode, choices must include exactly one correct answer.
- In with-choices mode, choices must be unique non-negative integers.
- In with-choices mode, choices must be shown in randomized order.
- In without-choices mode, the practice card must show a numeric input field and a submit button instead of answer choice buttons.
- In without-choices mode, answer entry must happen through the numeric input field and submit button only.
- After clearing easy and its review queue in with-choices mode, start medium with a newly randomized full queue.
- After clearing medium and its review queue in with-choices mode, start hard with a newly randomized full queue.
- After clearing hard and its review queue in with-choices mode, show a completion state.
- After clearing the without-choices typed round and its review queue, show a completion state.
- The practice and completion states must show progress toward clearing all required questions for the selected table and selected practice mode.
- The progress bar must include pending same-round review questions as remaining required questions.
- The progress bar total may temporarily exceed the selected mode's base total while same-round review questions are pending.
- The progress bar must only reach full progress when the current queue and review queue are both clear.
- The progress bar must advance after correct answers that reduce the remaining required questions.
- The progress bar must stay unchanged after incorrect answers.
- The progress bar must read as a subtle hint, not a score, timer, rank, or reward system.
- In with-choices mode, the base progress total must be 39.
- In without-choices mode, the base progress total must be 13.
- The app must count every submitted answer as one total attempt.
- The app must count every correct submitted answer as one correct attempt, including review answers.
- The completion state must show a rounded correct-attempt percentage for the just-finished table.
- Attempt counts must reset when the student returns to table selection and starts another table session.
- The student must be able to navigate back to the table picker from the practice or completion state.
- The table-switch action must read as neutral navigation, not a danger or destructive action.
- The table-switch action must be visually secondary and must not span the practice card as the dominant action.
- The active question and answer choices must be the dominant visual elements inside the practice card.
- In without-choices mode, the active question and answer-entry controls must be the dominant visual elements inside the practice card.
- In with-choices mode, the round label should sit with the practice task instead of floating as a disconnected left-side element.
- In without-choices mode, the mode context should remain visible in text near the practice task.
- Decorative striped artwork must not overlap instructional copy in tablet portrait layouts.

## Answer Choice Requirements

- The correct answer is `selectedTable * currentMultiplicand`.
- Distractors should be close to the correct answer.
- Preferred distractors are products from the same selected table using nearby multiplicands.
- Nearby means try offsets in this order: `-1`, `1`, `-2`, `2`, `-3`, `3`, then continue outward if needed.
- Distractors must stay within non-negative products and must not duplicate the correct answer.
- If same-table nearby products are insufficient, use the nearest non-negative integers around the correct answer that are not duplicates.
- Shuffle final choices after the correct answer and distractors are selected.

## Feedback Requirements

- Correct answer feedback should be brief and positive.
- Incorrect answer feedback should be exactly `Try again.`
- Incorrect answer state must use a red or danger visual treatment, not green.
- Green visual treatment must be reserved for correct answer state.
- Feedback must not shame, rank, or punish the student.
- The next question should only appear after a correct answer.
- The question prompt should render the multiplication symbol with the `&times;` HTML entity and should not include trailing `= ?` text.
- The playing screen should not show a separate selected-table heading such as `5 times table`; the current question provides the table context.
- The typed-answer UI must not add extra answer controls beyond the numeric field and submit button.

## Accessibility Requirements

- Questions must be exposed as text, not image-only content.
- With-choices answer choices must be semantic buttons with clear accessible names.
- Without-choices mode must expose a semantic numeric input with a clear accessible name and a semantic submit button.
- Touch targets must remain at least 56px high.
- The current round or active practice mode should be visible in text.
- The progress indicator must expose `progressbar` semantics without visible progress text.
- Feedback should be available as text and not rely on color alone.
- Focus states must remain visible.
- The flow must work in tablet portrait and landscape.

## Child-Safety And Privacy Requirements

- No personal data is collected.
- No analytics or telemetry is added.
- No ads, social sharing, or external network calls are added.
- No performance labels such as “bad”, “slow”, or “failed”.
- Mistake retry should be framed as practice, not punishment.
- Review questions should not be described as failure or penalty.
- Attempt percentage copy should be factual and supportive, not a grade or ranking.

## Boundaries

- Always: keep table choices within `1` through `12`.
- Always: show the practice mode chooser after table selection.
- Always: keep multiplicands within `0` through `12`.
- Always: in with-choices mode, generate multiple-choice options with exactly one correct answer.
- Always: in without-choices mode, accept answers through a numeric input field and submit button.
- Always: compute per-table session progress from remaining main-queue questions plus pending review questions, using the selected mode's base total.
- Always: compute completion percentage from active-session answer attempts only.
- Always: test queue behavior for correct and incorrect answers.
- Always: ask recorded missed questions again before advancing to the next difficulty.
- Always: ask recorded missed questions again before completing the without-choices typed round.
- Always: use plain `Math.random` in production through dependency injection so tests can supply deterministic random sources.
- Ask first: adding persistence, timers, scoring, sound, animation, adaptive spaced repetition beyond the queue rule, or extra practice modes.
- Never: collect student data, add trackers, add accounts, or add shame-based feedback.

## Acceptance Criteria

- Choosing a table opens a practice mode chooser with with choices and without choices options.
- Choosing with choices starts an easy round with two choices per question.
- Choosing without choices starts one typed round with a numeric input field and submit button instead of answer buttons.
- The first round queue contains all multiplicands `0` through `12` in randomized order.
- Questions are presented one at a time.
- Correct answers remove the current multiplicand from the active queue.
- Wrong answers keep the same question active and ask the student to retry.
- Wrong answers in the main queue record that multiplicand for same-round review.
- A recorded missed question is asked again after the main round queue is cleared and before the next difficulty starts.
- In without-choices mode, a recorded missed question is asked again after the main typed round queue is cleared and before completion.
- A missed question is recorded only once per round even if the student chooses multiple wrong answers before correcting it.
- The with-choices progress indicator starts at 0 of 39 and does not advance after wrong answers.
- The without-choices progress indicator starts at 0 of 13 and does not advance after wrong answers.
- The progress indicator stays below full progress while any current question or review question remains pending.
- The progress indicator reaches full progress only after clearing the active mode's final queue and its review queue.
- The progress indicator must not show visible labels such as `Table progress` or counts such as `4 / 39`.
- The completion screen shows a rounded percentage of correct attempts over total attempts.
- A wrong answer followed by the required retry lowers the completion percentage.
- Starting a different table starts a fresh attempt count.
- The practice screen visually prioritizes the current question and answer choices over the back navigation.
- In without-choices mode, the practice screen visually prioritizes the current question, number field, and submit button over the back navigation.
- The practice card keeps an approximately 4:3 ratio on tablet-sized viewports while avoiding a small task island in the middle.
- The landing chooser copy remains readable in portrait, with no decorative art covering text.
- Wrong answers do not use green highlighting for the selected choice or feedback.
- Clearing easy starts medium with three choices per question.
- Clearing medium starts hard with four choices per question.
- Without-choices mode completes after one typed round plus any recorded review questions.
- Without-choices mode does not show answer choice buttons.
- Clearing hard shows a congratulatory completion message and offers neutral navigation back to the table picker.
- Choices are unique, include the correct answer, and use close distractors.
- Component or unit tests cover queue progression, wrong-answer retry behavior, round progression, typed-answer progression, and choice generation.
- Playwright covers representative tablet flows from table selection through both practice modes.
- `make validate` passes.

## Testing Strategy

- Unit tests for queue initialization with injectable randomness.
- Unit tests for the `0` through `12` multiplicand range.
- Unit tests for correct-answer queue advancement.
- Unit tests for wrong-answer retry behavior.
- Unit tests for recording missed questions into same-round review.
- Unit or component tests that missed questions are asked again before round progression.
- Unit or component tests for with-choices 39-step progress calculation.
- Unit or component tests for without-choices 13-step progress calculation.
- Unit or component tests for attempt counting and completion percentage.
- Unit tests for round progression from easy to medium to hard to complete.
- Unit tests for answer choice counts and uniqueness.
- Unit tests for close distractor generation.
- Component tests for practice mode selection, rendering current question, feedback, round label, and typed-answer controls.
- E2E tests for choosing a table and answering at least one question in both practice modes on tablet viewport.

## Test Plan

- Run `make test`.
- Run `make test-e2e`.
- Run `make validate`.

## Analytics And Telemetry

None.

## Resolved Questions

- Incorrect feedback says `Try again.` and does not advance the queue.
- Incorrect answers are retried immediately and recorded for one same-round review before the next difficulty starts.
- On hard-round completion, congratulate the student and offer neutral navigation back to the table picker.
- Use plain `Math.random` in production with dependency injection for tests.
- Multiplicands are `0` through `12`; table choices remain `1` through `12`.
- Progress is session-local and uses a 39-fact base total in with-choices mode and a 13-fact base total in without-choices mode.
- Completion percentage is session-local and includes all answer taps for the just-finished table.
- Table selection now branches to a practice mode chooser with with choices and without choices options.
- Without-choices mode is a single typed round rather than an easy/medium/hard progression.
- Without-choices mode submits answers through a numeric input field and a submit button.
- Without-choices mode uses a 13-fact base progress total for the selected table session.

## Out Of Scope

- Persisted progress.
- Long-term spaced repetition.
- Timers.
- Scoring.
- Sound.
- Animation.
- User accounts.
- Analytics.
