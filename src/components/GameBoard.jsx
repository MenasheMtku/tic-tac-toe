import Mark from "./Mark";
import { squareName } from "../logic/game";

function WinLine({ line }) {
  const center = ({ row, column }) => [column * 100 + 50, row * 100 + 50];
  const [x1, y1] = center(line[0]);
  const [x2, y2] = center(line[2]);
  const dx = (x2 - x1) * 0.16;
  const dy = (y2 - y1) * 0.16;
  return (
    <svg className="win-line" viewBox="0 0 300 300" aria-hidden="true">
      <line pathLength="1" x1={x1 - dx} y1={y1 - dy} x2={x2 + dx} y2={y2 + dy} />
    </svg>
  );
}

export default function GameBoard({ board, win, isOver, onSelect }) {
  return (
    <div className="board" role="group" aria-label="Game board">
      <svg className="grid-lines" viewBox="0 0 300 300" aria-hidden="true">
        <path d="M100 10 C98 100 102 200 100 290 M200 10 C202 100 198 200 200 290 M10 100 C100 102 200 98 290 100 M10 200 C100 198 200 202 290 200" />
      </svg>
      {board.map((cells, row) =>
        cells.map((symbol, col) => (
          <button
            key={`${row}${col}`}
            type="button"
            className="cell"
            // aria-disabled (not disabled) keeps keyboard focus in place after a move
            aria-disabled={isOver || symbol !== null}
            aria-label={`${squareName(row, col)}, ${symbol ?? "empty"}`}
            onClick={() => onSelect(row, col)}
          >
            {symbol && <Mark symbol={symbol} />}
          </button>
        ))
      )}
      {win && <WinLine line={win.line} />}
    </div>
  );
}
