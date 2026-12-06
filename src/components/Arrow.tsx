/** Site arrow: a straight shaft with a right-angle head and rounded corner (`headOnly` drops the shaft). Takes the surrounding text colour. */
export function Arrow({ className = "", flip = false, headOnly = false }: { className?: string; flip?: boolean; headOnly?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox={headOnly ? "16 0 11 16" : "0 0 28 16"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${headOnly ? "h-[0.9em] w-[0.62em]" : "h-[0.7em] w-[1.2em]"} ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <path d={headOnly ? "M19 2l6 6-6 6" : "M2 8h23M19 2l6 6-6 6"} />
    </svg>
  );
}
