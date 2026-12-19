// A wide, outlined heart (about 100 x 92) with a pointed base.
export const HEART =
  "M50 92 L9 50 C-3 36 0 14 19 8 C33 4 46 12 50 24 C54 12 67 4 81 8 C100 14 103 36 91 50 Z";

type HeartsIconProps = {
  className?: string;
  /** Per-heart fill, left to right. A missing entry follows the site accent. */
  fills?: (string | undefined)[];
};

/** Three overlapping hearts. Decorative. */
export function HeartsIcon({ className = "", fills = [] }: HeartsIconProps) {
  const fill = (i: number) => fills[i] ?? "var(--color-accent)";
  const heart = "transition-[fill] duration-200";
  return (
    <svg
      aria-hidden
      viewBox="-9 -10 274 112"
      className={className}
      // Canvas-colored outline carves a gap where hearts overlap.
      stroke="var(--color-canvas)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Painted back to front: right, middle, left. */}
      <path
        d={HEART}
        className={heart}
        style={{ fill: fill(2) }}
        transform="translate(156 0) rotate(3 50 50)"
      />
      <path
        d={HEART}
        className={heart}
        style={{ fill: fill(1) }}
        transform="translate(78 0) rotate(3 50 50)"
      />
      <path
        d={HEART}
        className={heart}
        style={{ fill: fill(0) }}
        transform="rotate(3 50 50)"
      />
    </svg>
  );
}
