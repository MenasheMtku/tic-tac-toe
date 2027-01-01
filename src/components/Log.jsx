import { squareName } from "../logic/game";

export default function Log({ turns, names }) {
  if (turns.length === 0) return null;
  return (
    <section className="log" aria-labelledby="log-title">
      <h2 id="log-title">Moves</h2>
      <ol reversed>
        {turns.map(({ square, player }) => (
          <li key={`${square.row}${square.col}`}>
            {names[player]} played {player} in the {squareName(square.row, square.col)}
          </li>
        ))}
      </ol>
    </section>
  );
}
