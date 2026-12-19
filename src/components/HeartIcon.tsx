import { HEART } from "./HeartsIcon";

type HeartIconProps = {
  /** filled: solid in the accent. outline: an empty, ink-colored outline. */
  variant: "filled" | "outline";
  /** Accessible name. Omit to make the heart decorative. */
  label?: string;
  className?: string;
};

/** A single heart, the same shape as the nav hearts. */
export function HeartIcon({ variant, label, className = "" }: HeartIconProps) {
  const filled = variant === "filled";
  return (
    <svg
      viewBox="-8 -2 116 100"
      className={`shrink-0 ${filled ? "text-accent" : "text-ink/70"} ${className}`.trim()}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="8"
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d={HEART} transform="rotate(3 50 50)" />
    </svg>
  );
}
