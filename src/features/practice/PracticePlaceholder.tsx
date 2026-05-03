import { useState } from "react";

import {
  answerRoundQuestion,
  createQuestion,
  createRoundState,
  getNextPracticeStatus,
  getPracticeProgress,
  type PracticeMode,
  type PracticeQuestion,
  type PracticeProgress,
  type PracticeRoundState,
} from "./practiceRound";

const multiplicationTables = Array.from({ length: 12 }, (_, index) => index + 1);

type ModeSelectionSession = {
  status: "mode-selection";
  table: number;
};

type PlayingSession = {
  status: "playing";
  table: number;
  mode: PracticeMode;
  roundState: PracticeRoundState;
  question: PracticeQuestion;
  feedback: PracticeFeedback | null;
  attempts: AttemptSummary;
  answerInput: string;
};

type CompleteSession = {
  status: "complete";
  table: number;
  mode: PracticeMode;
  attempts: AttemptSummary;
};

type PracticeSession = ModeSelectionSession | PlayingSession | CompleteSession;

type PracticeFeedback = {
  message: string;
  tone: "correct" | "incorrect";
  selectedAnswer: number;
  questionKey: string;
};

type AttemptSummary = {
  correct: number;
  total: number;
};

export function PracticePlaceholder() {
  const [session, setSession] = useState<PracticeSession | null>(null);

  if (session?.status === "mode-selection") {
    return (
      <main className="app-shell" aria-labelledby="mode-title">
        <section className="hero-card">
          <p className="eyebrow">{session.table} times table</p>
          <h1 id="mode-title">How do you want to practise?</h1>
          <p className="hero-copy">
            Choose with choices for the existing easy, medium, and hard ladder, or choose without
            choices for one typed-answer round.
          </p>
        </section>

        <section className="table-panel" aria-labelledby="practice-modes-title">
          <h2 id="practice-modes-title">Pick a mode</h2>
          <div className="mode-grid" aria-label="Practice modes">
            <button
              className="touch-button touch-button--primary mode-choice"
              type="button"
              onClick={() => {
                setSession(startPractice(session.table, "withChoices"));
              }}
            >
              With choices
            </button>
            <button
              className="touch-button touch-button--secondary mode-choice"
              type="button"
              onClick={() => {
                setSession(startPractice(session.table, "withoutChoices"));
              }}
            >
              Without choices
            </button>
          </div>
          <button
            className="table-switch-button"
            type="button"
            onClick={() => {
              setSession(null);
            }}
          >
            Back to tables
          </button>
        </section>
      </main>
    );
  }

  if (session?.status === "playing") {
    const typedAnswer = parseTypedAnswer(session.answerInput);

    return (
      <main className="app-shell app-shell--practice" aria-label="Practice question">
        <section className="hero-card practice-card">
          <PracticeProgressBar progress={getPracticeProgress(session.roundState, session.mode)} />
          <p className="eyebrow">{getPlayingEyebrow(session.mode, session.roundState.round)}</p>
          <div className="practice-prompt" aria-label="Current practice question">
            {session.table} &times; {session.question.multiplicand}
          </div>
          {session.mode === "withChoices" ? (
            <div className="answer-grid" aria-label="Answer choices">
              {session.question.choices.map((choice) => (
                <button
                  key={choice}
                  className={getAnswerChoiceClass(session, choice)}
                  type="button"
                  aria-label={`Choose answer ${choice}`}
                  aria-invalid={isIncorrectSelection(session, choice) ? true : undefined}
                  onClick={() => {
                    setSession(resolveAnswer(session, choice));
                  }}
                >
                  {choice}
                </button>
              ))}
            </div>
          ) : (
            <form
              className="typed-answer-form"
              aria-label="Typed answer"
              onSubmit={(event) => {
                event.preventDefault();

                if (typedAnswer === null) {
                  return;
                }

                setSession(resolveAnswer(session, typedAnswer));
              }}
            >
              <label className="typed-answer-label" htmlFor="typed-answer-input">
                Type your answer
              </label>
              <input
                id="typed-answer-input"
                className="typed-answer-input"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={session.answerInput}
                aria-invalid={session.feedback?.tone === "incorrect" ? true : undefined}
                onChange={(event) => {
                  setSession({
                    ...session,
                    answerInput: event.target.value,
                  });
                }}
              />
              <button
                className="touch-button touch-button--primary typed-answer-submit"
                type="submit"
                disabled={typedAnswer === null}
              >
                Submit answer
              </button>
            </form>
          )}
          {session.feedback ? (
            <p
              className={`feedback-message feedback-message--${session.feedback.tone}`}
              role="status"
            >
              {session.feedback.message}
            </p>
          ) : null}
          <button
            className="table-switch-button"
            type="button"
            onClick={() => {
              setSession(null);
            }}
          >
            Back to tables
          </button>
        </section>
      </main>
    );
  }

  if (session?.status === "complete") {
    return (
      <main className="app-shell app-shell--practice" aria-labelledby="complete-title">
        <section className="hero-card practice-card">
          <PracticeProgressBar progress={getPracticeProgress("complete", session.mode)} />
          <p className="eyebrow">{getCompletionEyebrow(session.mode)}</p>
          <h1 id="complete-title">You completed the {session.table} times table!</h1>
          <p className="hero-copy">{getCompletionCopy(session.mode)}</p>
          <div className="completion-accuracy" aria-label="Correct attempt percentage">
            <strong>{formatAccuracyPercent(session.attempts)}%</strong>
            <span>of your tries were correct</span>
          </div>
          <button
            className="table-switch-button"
            type="button"
            onClick={() => {
              setSession(null);
            }}
          >
            Back to tables
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell" aria-labelledby="page-title">
      <section className="hero-card">
        <p className="eyebrow">Middle Dot</p>
        <h1 id="page-title">Choose your times table.</h1>
        <p className="hero-copy">
          Pick a number from 1 to 12. Choose whether to practise with choices or without choices.
        </p>
      </section>

      <section className="table-panel" aria-labelledby="tables-title">
        <h2 id="tables-title">Pick one</h2>
        <div className="table-grid" aria-label="Multiplication tables">
          {multiplicationTables.map((tableNumber) => (
            <button
              key={tableNumber}
              className="table-choice"
              type="button"
              aria-label={`Choose ${tableNumber} times table`}
              onClick={() => {
                setSession({
                  status: "mode-selection",
                  table: tableNumber,
                });
              }}
            >
              {tableNumber}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

function PracticeProgressBar({ progress }: { progress: PracticeProgress }) {
  const percentComplete = progress.total === 0 ? 0 : (progress.completed / progress.total) * 100;

  return (
    <div className="practice-progress">
      <div
        className="practice-progress__track"
        role="progressbar"
        aria-label="Practice completion"
        aria-valuemin={0}
        aria-valuemax={progress.total}
        aria-valuenow={progress.completed}
      >
        <div className="practice-progress__bar" style={{ width: `${percentComplete}%` }} />
      </div>
    </div>
  );
}

function startPractice(table: number, mode: PracticeMode): PlayingSession {
  const roundState = createRoundState("easy");
  const question = createQuestion(table, roundState);

  if (question === null) {
    throw new Error("Practice cannot start with an empty round queue.");
  }

  return {
    status: "playing",
    table,
    mode,
    roundState,
    question,
    feedback: null,
    attempts: { correct: 0, total: 0 },
    answerInput: "",
  };
}

function resolveAnswer(session: PlayingSession, selectedAnswer: number): PracticeSession {
  const isCorrect = selectedAnswer === session.question.correctAnswer;
  const feedback = createFeedback(session.question, selectedAnswer, isCorrect);
  const attempts = recordAttempt(session.attempts, isCorrect);

  if (!isCorrect) {
    return {
      ...session,
      roundState: answerRoundQuestion(session.roundState, isCorrect),
      feedback,
      attempts,
      answerInput: "",
    };
  }

  const nextRoundState = answerRoundQuestion(session.roundState, isCorrect);

  if (nextRoundState.queue.length > 0) {
    return createPlayingSession(session.table, session.mode, nextRoundState, feedback, attempts);
  }

  const nextRound = getNextPracticeStatus(session.mode, session.roundState.round);

  if (nextRound === "complete") {
    return {
      status: "complete",
      table: session.table,
      mode: session.mode,
      attempts,
    };
  }

  return createPlayingSession(
    session.table,
    session.mode,
    createRoundState(nextRound),
    feedback,
    attempts,
  );
}

function createPlayingSession(
  table: number,
  mode: PracticeMode,
  roundState: PracticeRoundState,
  feedback: PracticeFeedback | null,
  attempts: AttemptSummary,
): PlayingSession {
  const question = createQuestion(table, roundState);

  if (question === null) {
    throw new Error("A playing session needs a current question.");
  }

  return {
    status: "playing",
    table,
    mode,
    roundState,
    question,
    feedback,
    attempts,
    answerInput: "",
  };
}

function recordAttempt(attempts: AttemptSummary, isCorrect: boolean): AttemptSummary {
  return {
    correct: attempts.correct + (isCorrect ? 1 : 0),
    total: attempts.total + 1,
  };
}

function formatAccuracyPercent(attempts: AttemptSummary) {
  if (attempts.total === 0) {
    return 0;
  }

  return Math.round((attempts.correct / attempts.total) * 100);
}

function createFeedback(
  question: PracticeQuestion,
  selectedAnswer: number,
  isCorrect: boolean,
): PracticeFeedback {
  if (isCorrect) {
    return {
      message: "Nice work. Keep going.",
      tone: "correct",
      selectedAnswer,
      questionKey: getQuestionKey(question),
    };
  }

  return {
    message: "Try again.",
    tone: "incorrect",
    selectedAnswer,
    questionKey: getQuestionKey(question),
  };
}

function formatRoundName(round: PracticeRoundState["round"]) {
  return round[0].toUpperCase() + round.slice(1);
}

function getPlayingEyebrow(mode: PracticeMode, round: PracticeRoundState["round"]) {
  if (mode === "withoutChoices") {
    return "Without choices";
  }

  return `${formatRoundName(round)} round`;
}

function getCompletionEyebrow(mode: PracticeMode) {
  if (mode === "withoutChoices") {
    return "Typed round complete";
  }

  return "All rounds complete";
}

function getCompletionCopy(mode: PracticeMode) {
  if (mode === "withoutChoices") {
    return "You cleared the typed round. Pick another table when you are ready.";
  }

  return "You cleared easy, medium, and hard. Pick another table when you are ready.";
}

function parseTypedAnswer(value: string) {
  const trimmedValue = value.trim();

  if (trimmedValue === "") {
    return null;
  }

  const parsedValue = Number(trimmedValue);

  if (!Number.isFinite(parsedValue) || parsedValue < 0) {
    return null;
  }

  return parsedValue;
}

function getAnswerChoiceClass(session: PlayingSession, choice: number) {
  const classes = ["answer-choice"];
  const feedback = session.feedback;

  if (feedback !== null && isCurrentFeedbackSelection(session, choice)) {
    classes.push(`answer-choice--${feedback.tone}`);
  }

  return classes.join(" ");
}

function isIncorrectSelection(session: PlayingSession, choice: number) {
  const feedback = session.feedback;

  return (
    feedback !== null &&
    feedback.tone === "incorrect" &&
    isCurrentFeedbackSelection(session, choice)
  );
}

function isCurrentFeedbackSelection(session: PlayingSession, choice: number) {
  return (
    session.feedback !== null &&
    session.feedback.selectedAnswer === choice &&
    session.feedback.questionKey === getQuestionKey(session.question)
  );
}

function getQuestionKey(question: PracticeQuestion) {
  return `${question.round}:${question.table}:${question.multiplicand}`;
}
