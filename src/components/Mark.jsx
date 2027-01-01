export default function Mark({ symbol, className = "" }) {
  return (
    <svg className={`mark mark-${symbol} ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      {symbol === "X" ? (
        <>
          <path pathLength="1" d="M22 22 C40 42 60 58 79 79" />
          <path pathLength="1" d="M78 21 C60 40 42 60 21 78" />
        </>
      ) : (
        <path pathLength="1" d="M52 20 C74 20 82 36 81 52 C80 70 66 81 49 80 C31 79 19 66 20 49 C21 31 36 19 56 21" />
      )}
    </svg>
  );
}
