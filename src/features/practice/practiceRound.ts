export type PracticeMode = "withChoices" | "withoutChoices";

export type PracticeRound = "easy" | "medium" | "hard";

export type PracticeStatus = PracticeRound | "complete";

export type RandomSource = () => number;

export type PracticeQuestion = {
  table: number;
  multiplicand: number;
  round: PracticeRound;
  choices: number[];
  correctAnswer: number;
};

export type PracticeRoundState = {
  round: PracticeRound;
  queue: number[];
  retryQueue: number[];
  completed: number;
  isRetryingMisses: boolean;
};

export type PracticeProgress = {
  completed: number;
  total: number;
};

export const practiceRounds: PracticeRound[] = ["easy", "medium", "hard"];

export const multiplicands = Array.from({ length: 13 }, (_, index) => index);

export const totalPracticeAnswers = multiplicands.length * practiceRounds.length;

const practiceModeBaseTotals: Record<PracticeMode, number> = {
  withChoices: totalPracticeAnswers,
  withoutChoices: multiplicands.length,
};

const roundChoiceCounts: Record<PracticeRound, number> = {
  easy: 2,
  medium: 3,
  hard: 4,
};

export function getChoiceCount(round: PracticeRound) {
  return roundChoiceCounts[round];
}

export function getNextRound(round: PracticeRound): PracticeStatus {
  if (round === "easy") {
    return "medium";
  }

  if (round === "medium") {
    return "hard";
  }

  return "complete";
}

export function getNextPracticeStatus(mode: PracticeMode, round: PracticeRound): PracticeStatus {
  if (mode === "withoutChoices") {
    return "complete";
  }

  return getNextRound(round);
}

export function getPracticeProgress(
  roundStateOrStatus: PracticeRoundState | "complete",
  mode: PracticeMode = "withChoices",
): PracticeProgress {
  const baseTotal = getPracticeBaseTotal(mode);

  if (roundStateOrStatus === "complete") {
    return {
      completed: baseTotal,
      total: baseTotal,
    };
  }

  const remainingReviewQuestions = getRemainingReviewQuestions(roundStateOrStatus);
  const total = baseTotal + remainingReviewQuestions;
  const remaining = getRemainingBaseQuestions(roundStateOrStatus, mode) + remainingReviewQuestions;

  return {
    completed: total - remaining,
    total,
  };
}

export function getPracticeBaseTotal(mode: PracticeMode) {
  return practiceModeBaseTotals[mode];
}

function getRemainingBaseQuestions(roundState: PracticeRoundState, mode: PracticeMode) {
  const currentRoundRemaining = roundState.isRetryingMisses ? 0 : roundState.queue.length;
  const futureRoundCount =
    mode === "withoutChoices"
      ? 0
      : practiceRounds.length - practiceRounds.indexOf(roundState.round) - 1;

  return currentRoundRemaining + futureRoundCount * multiplicands.length;
}

function getRemainingReviewQuestions(roundState: PracticeRoundState) {
  return (roundState.isRetryingMisses ? roundState.queue.length : 0) + roundState.retryQueue.length;
}

export function shuffleNumbers(numbers: number[], random: RandomSource = Math.random) {
  const shuffled = [...numbers];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

export function createRoundState(round: PracticeRound, random: RandomSource = Math.random) {
  return {
    round,
    queue: shuffleNumbers(multiplicands, random),
    retryQueue: [],
    completed: 0,
    isRetryingMisses: false,
  };
}

export function answerQuestion(queue: number[], isCorrect: boolean) {
  if (queue.length === 0) {
    return [];
  }

  return isCorrect ? queue.slice(1) : queue;
}

export function answerRoundQuestion(
  roundState: PracticeRoundState,
  isCorrect: boolean,
): PracticeRoundState {
  const currentMultiplicand = roundState.queue[0];

  if (currentMultiplicand === undefined) {
    return roundState;
  }

  if (!isCorrect) {
    if (roundState.isRetryingMisses || roundState.retryQueue.includes(currentMultiplicand)) {
      return roundState;
    }

    return {
      ...roundState,
      retryQueue: [...roundState.retryQueue, currentMultiplicand],
    };
  }

  const nextQueue = roundState.queue.slice(1);

  if (roundState.isRetryingMisses) {
    return {
      ...roundState,
      queue: nextQueue,
    };
  }

  const nextCompleted = roundState.completed + 1;

  if (nextQueue.length === 0 && roundState.retryQueue.length > 0) {
    return {
      ...roundState,
      queue: roundState.retryQueue,
      retryQueue: [],
      completed: nextCompleted,
      isRetryingMisses: true,
    };
  }

  return {
    ...roundState,
    queue: nextQueue,
    completed: nextCompleted,
  };
}

export function createQuestion(
  table: number,
  roundState: PracticeRoundState,
  random: RandomSource = Math.random,
): PracticeQuestion | null {
  const multiplicand = roundState.queue[0];

  if (multiplicand === undefined) {
    return null;
  }

  const correctAnswer = table * multiplicand;

  return {
    table,
    multiplicand,
    round: roundState.round,
    choices: createAnswerChoices(table, multiplicand, getChoiceCount(roundState.round), random),
    correctAnswer,
  };
}

export function createAnswerChoices(
  table: number,
  multiplicand: number,
  choiceCount: number,
  random: RandomSource = Math.random,
) {
  const correctAnswer = table * multiplicand;
  const choices = new Set([correctAnswer]);

  for (let distance = 1; choices.size < choiceCount && distance <= 12; distance += 1) {
    addSameTableDistractor(choices, table, multiplicand - distance, correctAnswer);
    if (choices.size >= choiceCount) {
      break;
    }
    addSameTableDistractor(choices, table, multiplicand + distance, correctAnswer);
  }

  for (let distance = 1; choices.size < choiceCount; distance += 1) {
    addFallbackDistractor(choices, correctAnswer - distance, correctAnswer);
    if (choices.size >= choiceCount) {
      break;
    }
    addFallbackDistractor(choices, correctAnswer + distance, correctAnswer);
  }

  return shuffleNumbers([...choices], random);
}

function addSameTableDistractor(
  choices: Set<number>,
  table: number,
  candidateMultiplicand: number,
  correctAnswer: number,
) {
  if (candidateMultiplicand < 0 || candidateMultiplicand > 12) {
    return;
  }

  addFallbackDistractor(choices, table * candidateMultiplicand, correctAnswer);
}

function addFallbackDistractor(choices: Set<number>, candidate: number, correctAnswer: number) {
  if (candidate < 0 || candidate === correctAnswer) {
    return;
  }

  choices.add(candidate);
}
