import { HEART } from "./HeartsIcon";

/**
 * How high from the bottom the heart is filled (share of its height) when a
 * tenth, two tenths, … of its area is filled. The tip is narrow, so a third of
 * the area needs half the height. Measured from the HEART path.
 */
const HEIGHT_BY_AREA_TENTH = [0, 0.275, 0.388, 0.476, 0.55, 0.618, 0.684, 0.749, 0.815, 0.887, 1];

function heightForArea(area: number): number {
  const at = Math.min(Math.max(area, 0), 1) * 10;
  const i = Math.min(Math.floor(at), 9);
  const [low, high] = [HEIGHT_BY_AREA_TENTH[i], HEIGHT_BY_AREA_TENTH[i + 1]];
  return low + (high - low) * (at - i);
}

const TONES = { accent: "text-accent", ink: "text-ink" };

type HeartIconProps = {
  /**
   * How much of the heart's area is filled, from the bottom up: 0 (just the
   * outline) to 1 (solid). Defaults to 1.
   */
  fill?: number;
  /** accent: the site accent. ink: the text color, for examples (the hearts' key). */
  tone?: keyof typeof TONES;
  /** Accessible name. Omit to make the heart decorative. */
  label?: string;
  className?: string;
};

/** A single heart, the same shape as the nav hearts. */
export function HeartIcon({ fill = 1, tone = "accent", label, className = "" }: HeartIconProps) {
  const solid = fill >= 1;
  const partial = fill > 0 && !solid;
  return (
    <svg
      viewBox="-8 -2 116 100"
      className={`shrink-0 ${TONES[tone]} ${className}`.trim()}
      fill={solid ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="8"
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {partial && (
        <path
          d={HEART}
          transform="rotate(3 50 50)"
          fill="currentColor"
          stroke="none"
          style={{ clipPath: `inset(${(1 - heightForArea(fill)) * 100}% 0 0 0)` }}
        />
      )}
      <path d={HEART} transform="rotate(3 50 50)" />
    </svg>
  );
}
