import { useState } from "react";
import Mark from "./Mark";

export default function Player({ symbol, name, wins, isActive, onRename }) {
  const [draft, setDraft] = useState(null);
  const isEditing = draft !== null;

  function save(event) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (trimmed) onRename(symbol, trimmed);
    setDraft(null);
  }

  return (
    <li className={`player ${isActive ? "is-active" : ""}`}>
      <Mark symbol={symbol} className="player-mark" />
      {isEditing ? (
        <form onSubmit={save}>
          <input
            autoFocus
            maxLength={14}
            value={draft}
            aria-label={`Name for player ${symbol}`}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setDraft(null)}
          />
          <button type="submit" className="link">Save</button>
        </form>
      ) : (
        <>
          <span className="player-name">{name}</span>
          <button
            type="button"
            className="link"
            aria-label={`Rename ${name}`}
            onClick={() => setDraft(name)}
          >
            Rename
          </button>
        </>
      )}
      <span className="wins">{wins === 1 ? "1 win" : `${wins} wins`}</span>
    </li>
  );
}
