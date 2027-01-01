import { useState } from "react";
import Header from "./components/Header";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import GameOver from "./components/GameOver";
import Log from "./components/Log";
import { activeSymbol, buildBoard, findWin } from "./logic/game";

export default function App() {
  const [names, setNames] = useState({ X: "Player 1", O: "Player 2" });
  const [score, setScore] = useState({ X: 0, O: 0 });
  const [turns, setTurns] = useState([]);

  const active = activeSymbol(turns);
  const board = buildBoard(turns);
  const win = findWin(board);
  const isDraw = !win && turns.length === 9;
  const isOver = Boolean(win) || isDraw;

  function handleSelect(row, col) {
    if (isOver || board[row][col]) return;
    const next = [{ square: { row, col }, player: active }, ...turns];
    setTurns(next);
    const result = findWin(buildBoard(next));
    if (result) {
      setScore((s) => ({ ...s, [result.symbol]: s[result.symbol] + 1 }));
    }
  }

  function handleRename(symbol, name) {
    setNames((n) => ({ ...n, [symbol]: name }));
  }

  let status = `${names[active]}’s turn (${active})`;
  if (win) status = `${names[win.symbol]} wins!`;
  if (isDraw) status = "It’s a draw.";

  return (
    <>
      <Header />
      <main>
        <ul className="players">
          {["X", "O"].map((symbol) => (
            <Player
              key={symbol}
              symbol={symbol}
              name={names[symbol]}
              wins={score[symbol]}
              isActive={!isOver && active === symbol}
              onRename={handleRename}
            />
          ))}
        </ul>

        <p className="status" role="status">{status}</p>

        <GameBoard board={board} win={win} isOver={isOver} onSelect={handleSelect} />

        {isOver ? (
          <GameOver onRestart={() => setTurns([])} />
        ) : (
          <div className="actions">
            <button
              type="button"
              className="btn"
              onClick={() => setTurns((t) => t.slice(1))}
              disabled={turns.length === 0}
            >
              Undo move
            </button>
          </div>
        )}

        <Log turns={turns} names={names} />
      </main>
    </>
  );
}
