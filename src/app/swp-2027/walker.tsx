/** Silueta de espaldas a contraluz, como quien sale del portal. */
export function Walker({ large = false }: { large?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 40 100" className={`walker ${large ? "walker-lg" : ""}`}>
      <ellipse cx="20" cy="10" rx="6" ry="7" />
      <path d="M11 22 Q20 16 29 22 L32 52 Q31 56 28 55 L27 63 L25.5 97 L21.5 97 L20.5 67 L19.5 97 L15 97 L13 63 L12 55 Q9 56 8 52 Z" />
    </svg>
  );
}
