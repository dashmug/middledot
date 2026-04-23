import { useState } from "react";

const multiplicationTables = Array.from({ length: 12 }, (_, index) => index + 1);

export function PracticePlaceholder() {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);

  if (selectedTable !== null) {
    return (
      <main className="app-shell app-shell--practice" aria-labelledby="practice-title">
        <section className="hero-card practice-card">
          <p className="eyebrow">Ready to practise</p>
          <h1 id="practice-title">{selectedTable} times table</h1>
          <p className="hero-copy">
            Start with this first question. Take your time and say the answer out loud.
          </p>
          <div className="practice-prompt" aria-label="First practice question">
            {selectedTable} x 1 = ?
          </div>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              setSelectedTable(null);
            }}
          >
            Choose another table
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
          Pick a number from 1 to 12. Practice starts straight away, with big buttons made for
          tablet taps.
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
                setSelectedTable(tableNumber);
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
