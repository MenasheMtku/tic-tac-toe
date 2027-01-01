export default function GameOver({ onRestart }) {
  return (
    <div className="actions">
      <button type="button" className="btn btn-primary" autoFocus onClick={onRestart}>
        Play again
      </button>
    </div>
  );
}
