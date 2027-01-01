import { WINNING_COMBINATIONS } from "../data/combinations.js";

// gameTurns is newest-first; X always opens.
export function activeSymbol(turns) {
  return turns.length > 0 && turns[0].player === "X" ? "O" : "X";
}

export function buildBoard(turns) {
  const board = Array.from({ length: 3 }, () => Array(3).fill(null));
  for (const { square, player } of turns) board[square.row][square.col] = player;
  return board;
}

export function findWin(board) {
  for (const line of WINNING_COMBINATIONS) {
    const [a, b, c] = line.map(({ row, column }) => board[row][column]);
    if (a && a === b && a === c) return { symbol: a, line };
  }
  return null;
}

const ROWS = ["top", "middle", "bottom"];
const COLS = ["left", "center", "right"];

export function squareName(row, col) {
  return row === 1 && col === 1 ? "center" : `${ROWS[row]} ${COLS[col]}`;
}
