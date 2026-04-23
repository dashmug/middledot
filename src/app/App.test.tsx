import { fireEvent, render, screen } from "@testing-library/react";

import { App } from "./App";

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
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 7 times table" }));

    expect(screen.getByRole("heading", { name: /7 times table/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/first practice question/i)).toHaveTextContent("7 x 1 = ?");
    expect(screen.queryByRole("button", { name: "Choose 7 times table" })).not.toBeInTheDocument();
  });

  it("allows returning to table selection and choosing a different table", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Choose 4 times table" }));
    fireEvent.click(screen.getByRole("button", { name: /choose another table/i }));
    fireEvent.click(screen.getByRole("button", { name: "Choose 12 times table" }));

    expect(screen.getByRole("heading", { name: /12 times table/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/first practice question/i)).toHaveTextContent("12 x 1 = ?");
  });
});
