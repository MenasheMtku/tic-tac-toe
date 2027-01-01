import { useEffect, useRef } from "react";

export default function GameOver({ onRestart }) {
  const button = useRef(null);

  // Move focus for keyboard users without scrolling the result off screen.
  useEffect(() => {
    button.current.focus({ preventScroll: true });
  }, []);

  return (
    <div className="actions">
      <button ref={button} type="button" className="btn btn-primary" onClick={onRestart}>
        Play again
      </button>
    </div>
  );
}
