import {
  answerQuestion,
  answerRoundQuestion,
  createAnswerChoices,
  createQuestion,
  createRoundState,
  getChoiceCount,
  getNextPracticeStatus,
  getNextRound,
  getPracticeBaseTotal,
  getPracticeProgress,
  multiplicands,
  shuffleNumbers,
  totalPracticeAnswers,
} from "./practiceRound";

const lowestRandom = () => 0;

describe("practice round logic", () => {
  it("shuffles multiplicands with an injectable random source", () => {
    expect(shuffleNumbers([1, 2, 3, 4], lowestRandom)).toEqual([2, 3, 4, 1]);
  });

  it("creates a round queue containing all multiplicands", () => {
    const roundState = createRoundState("easy", lowestRandom);

    expect(roundState.round).toBe("easy");
    expect(multiplicands).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect([...roundState.queue].sort((first, second) => first - second)).toEqual(multiplicands);
    expect(roundState.queue).toHaveLength(13);
  });

  it("removes a correctly answered multiplicand from the queue", () => {
    expect(answerQuestion([4, 8, 12], true)).toEqual([8, 12]);
  });

  it("keeps an incorrectly answered multiplicand active", () => {
    expect(answerQuestion([4, 8, 12], false)).toEqual([4, 8, 12]);
  });

  it("records a wrong main-queue answer for same-round review", () => {
    const nextRoundState = answerRoundQuestion(
      {
        round: "easy",
        queue: [4, 8, 12],
        retryQueue: [],
        completed: 0,
        isRetryingMisses: false,
      },
      false,
    );

    expect(nextRoundState).toMatchObject({
      round: "easy",
      queue: [4, 8, 12],
      retryQueue: [4],
      completed: 0,
      isRetryingMisses: false,
    });
  });

  it("records each missed multiplicand once per round", () => {
    const firstMiss = answerRoundQuestion(
      {
        round: "easy",
        queue: [4, 8, 12],
        retryQueue: [],
        completed: 0,
        isRetryingMisses: false,
      },
      false,
    );

    const secondMiss = answerRoundQuestion(firstMiss, false);

    expect(secondMiss.retryQueue).toEqual([4]);
  });

  it("asks recorded misses again before the next difficulty round", () => {
    const roundState = {
      round: "easy" as const,
      queue: [4],
      retryQueue: [8],
      completed: 12,
      isRetryingMisses: false,
    };

    expect(answerRoundQuestion(roundState, true)).toEqual({
      round: "easy",
      queue: [8],
      retryQueue: [],
      completed: 13,
      isRetryingMisses: true,
    });
  });

  it("keeps progress below full while review questions are pending", () => {
    expect(
      getPracticeProgress({
        round: "easy",
        queue: [8],
        retryQueue: [],
        completed: 13,
        isRetryingMisses: true,
      }),
    ).toEqual({
      completed: 13,
      total: 40,
    });
  });

  it("does not show full progress during hard-round review", () => {
    expect(
      getPracticeProgress({
        round: "hard",
        queue: [8],
        retryQueue: [],
        completed: 13,
        isRetryingMisses: true,
      }),
    ).toEqual({
      completed: 39,
      total: 40,
    });
  });

  it("clears review questions after a correct retry answer", () => {
    const roundState = {
      round: "easy" as const,
      queue: [8],
      retryQueue: [],
      completed: 13,
      isRetryingMisses: true,
    };

    expect(answerRoundQuestion(roundState, true)).toEqual({
      round: "easy",
      queue: [],
      retryQueue: [],
      completed: 13,
      isRetryingMisses: true,
    });
  });

  it("progresses from easy to medium to hard to complete", () => {
    expect(getNextRound("easy")).toBe("medium");
    expect(getNextRound("medium")).toBe("hard");
    expect(getNextRound("hard")).toBe("complete");
  });

  it("completes immediately after the typed round in without-choices mode", () => {
    expect(getNextPracticeStatus("withoutChoices", "easy")).toBe("complete");
    expect(getNextPracticeStatus("withoutChoices", "medium")).toBe("complete");
    expect(getNextPracticeStatus("withoutChoices", "hard")).toBe("complete");
  });

  it("uses two, three, and four choices by round", () => {
    expect(getChoiceCount("easy")).toBe(2);
    expect(getChoiceCount("medium")).toBe(3);
    expect(getChoiceCount("hard")).toBe(4);
  });

  it("creates a question for the first queued multiplicand", () => {
    const question = createQuestion(
      7,
      {
        round: "medium",
        queue: [8, 2, 5],
        retryQueue: [],
        completed: 0,
        isRetryingMisses: false,
      },
      lowestRandom,
    );

    expect(question).toMatchObject({
      table: 7,
      multiplicand: 8,
      round: "medium",
      correctAnswer: 56,
    });
    expect(question?.choices).toHaveLength(3);
    expect(question?.choices).toContain(56);
  });

  it("creates unique close answer choices that include the correct answer", () => {
    const choices = createAnswerChoices(7, 8, 4, lowestRandom);

    expect(choices).toHaveLength(4);
    expect(new Set(choices).size).toBe(4);
    expect(choices).toContain(56);
    expect(choices).toEqual(expect.arrayContaining([49, 63, 42]));
  });

  it("allows zero as a correct answer and keeps choices non-negative", () => {
    const choices = createAnswerChoices(7, 0, 4, lowestRandom);

    expect(choices).toHaveLength(4);
    expect(new Set(choices).size).toBe(4);
    expect(choices).toContain(0);
    expect(choices.every((choice) => choice >= 0)).toBe(true);
  });

  it("calculates session progress across all three rounds", () => {
    expect(totalPracticeAnswers).toBe(39);
    expect(getPracticeBaseTotal("withChoices")).toBe(39);
    expect(
      getPracticeProgress({
        round: "easy",
        queue: multiplicands,
        retryQueue: [],
        completed: 0,
        isRetryingMisses: false,
      }),
    ).toEqual({
      completed: 0,
      total: 39,
    });
    expect(
      getPracticeProgress({
        round: "medium",
        queue: multiplicands.slice(3),
        retryQueue: [],
        completed: 3,
        isRetryingMisses: false,
      }),
    ).toEqual({
      completed: 16,
      total: 39,
    });
    expect(
      getPracticeProgress({
        round: "medium",
        queue: multiplicands.slice(3),
        retryQueue: [1, 2],
        completed: 3,
        isRetryingMisses: false,
      }),
    ).toEqual({
      completed: 16,
      total: 41,
    });
    expect(getPracticeProgress("complete")).toEqual({
      completed: 39,
      total: 39,
    });
  });

  it("calculates session progress for the single without-choices round", () => {
    expect(getPracticeBaseTotal("withoutChoices")).toBe(13);
    expect(
      getPracticeProgress(
        {
          round: "easy",
          queue: multiplicands,
          retryQueue: [],
          completed: 0,
          isRetryingMisses: false,
        },
        "withoutChoices",
      ),
    ).toEqual({
      completed: 0,
      total: 13,
    });
    expect(
      getPracticeProgress(
        {
          round: "easy",
          queue: multiplicands.slice(3),
          retryQueue: [1, 2],
          completed: 3,
          isRetryingMisses: false,
        },
        "withoutChoices",
      ),
    ).toEqual({
      completed: 3,
      total: 15,
    });
    expect(getPracticeProgress("complete", "withoutChoices")).toEqual({
      completed: 13,
      total: 13,
    });
  });
});
