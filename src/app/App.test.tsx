import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, vi } from "vitest";

import { App } from "./App";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("App", () => {
  it("renders table choices from 1 to 12", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /choose your times table/i })).toBeInTheDocument();

    for (let tableNumber = 1; tableNumber <= 12; tableNumber += 1) {
      expect(
        screen.getByRole("button", { name: `Choose ${tableNumber} times table` }),
      ).toHaveTextContent(String(tableNumber));
    }
  });

  it("starts practice immediately after choosing a table", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 7 times table" }));

    expect(screen.queryByRole("heading", { name: /7 times table/i })).not.toBeInTheDocument();
    expect(screen.getByText(/easy round/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/current practice question/i)).toHaveTextContent("7 × 1");
    const progress = screen.getByRole("progressbar", { name: /practice completion/i });
    expect(progress).toHaveAttribute("aria-valuenow", "0");
    expect(progress).toHaveAttribute("aria-valuemax", "39");
    expect(screen.queryByText(/table progress/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/0\s*\/\s*39/i)).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /choose answer/i })).toHaveLength(2);
    expect(screen.queryByRole("button", { name: "Choose 7 times table" })).not.toBeInTheDocument();
  });

  it("allows returning to table selection and choosing a different table", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 4 times table" }));
    fireEvent.click(screen.getByRole("button", { name: /back to tables/i }));
    fireEvent.click(screen.getByRole("button", { name: "Choose 12 times table" }));

    expect(screen.queryByRole("heading", { name: /12 times table/i })).not.toBeInTheDocument();
    expect(screen.getByLabelText(/current practice question/i)).toHaveTextContent("12 × 1");
  });

  it("keeps the same question active after an incorrect answer", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 7 times table" }));
    const incorrectAnswer = screen.getByRole("button", { name: "Choose answer 0" });
    fireEvent.click(incorrectAnswer);

    expect(screen.getByLabelText(/current practice question/i)).toHaveTextContent("7 × 1");
    expect(screen.getByRole("status")).toHaveTextContent(/try again/i);
    expect(incorrectAnswer).toHaveClass("answer-choice--incorrect");
    expect(screen.getByRole("status")).toHaveClass("feedback-message--incorrect");
    expect(screen.getByRole("progressbar", { name: /practice completion/i })).toHaveAttribute(
      "aria-valuenow",
      "0",
    );
  });

  it("advances after a correct answer", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 7 times table" }));
    fireEvent.click(screen.getByRole("button", { name: "Choose answer 7" }));

    expect(screen.getByRole("status")).toHaveTextContent(/nice work/i);
    expect(screen.getByLabelText(/current practice question/i)).toHaveTextContent("7 × 2");
    expect(screen.getByRole("progressbar", { name: /practice completion/i })).toHaveAttribute(
      "aria-valuenow",
      "1",
    );
  });

  it("asks a missed question again before advancing to the next round", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 7 times table" }));
    fireEvent.click(screen.getByRole("button", { name: "Choose answer 0" }));
    fireEvent.click(screen.getByRole("button", { name: "Choose answer 7" }));

    for (const correctAnswer of [14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 0]) {
      fireEvent.click(screen.getByRole("button", { name: `Choose answer ${correctAnswer}` }));
    }

    expect(screen.getByText(/easy round/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/current practice question/i)).toHaveTextContent("7 × 1");
    expect(screen.getByRole("progressbar", { name: /practice completion/i })).toHaveAttribute(
      "aria-valuemax",
      "40",
    );

    fireEvent.click(screen.getByRole("button", { name: "Choose answer 7" }));

    expect(screen.getByText(/medium round/i)).toBeInTheDocument();
    const progress = screen.getByRole("progressbar", { name: /practice completion/i });
    expect(progress).toHaveAttribute("aria-valuenow", "13");
    expect(progress).toHaveAttribute("aria-valuemax", "39");
  });

  it("shows the correct attempt percentage after finishing a table", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 7 times table" }));
    fireEvent.click(screen.getByRole("button", { name: "Choose answer 0" }));
    answerCurrentQuestionUntilComplete(7);

    expect(
      screen.getByRole("heading", { name: /you completed the 7 times table/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("98%")).toBeInTheDocument();
    expect(screen.getByText(/of your tries were correct/i)).toBeInTheDocument();
  });
});

function answerCurrentQuestionUntilComplete(table: number) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const question = screen.queryByLabelText(/current practice question/i);

    if (question === null) {
      return;
    }

    const multiplicand = Number(question.textContent?.match(new RegExp(`${table} × (\\d+)`))?.[1]);
    const correctAnswer = table * multiplicand;

    fireEvent.click(screen.getByRole("button", { name: `Choose answer ${correctAnswer}` }));
  }

  throw new Error("Practice did not complete within the expected number of answers.");
}
