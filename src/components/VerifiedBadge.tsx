import type { Verification } from "@/lib/companies";

const LABELS: Record<Verification, string> = {
  company: "Verified by company sources",
  employee: "Verified by employee",
  both: "Verified by company and employee",
};

/** A 12-point seal around (12, 12); its corners are softened by a round stroke. */
const SEAL = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 10.5 : 8.6;
  const angle = (i * Math.PI) / 12 - Math.PI / 2;
  return `${(12 + r * Math.cos(angle)).toFixed(2)},${(12 + r * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

const UNVERIFIED_LABEL = "Not yet verified";

const CHECK = "M7.8 12.3l2.8 2.8 5.6-5.8";
const QUESTION = "M9.7 9.6a2.4 2.4 0 1 1 3.3 2.2c-.6.3-1 .8-1 1.5v.4M12 16.6v.01";

const SIZES = { sm: "size-4", md: "size-7" };

type VerifiedBadgeProps = {
  verified?: Verification;
  size?: keyof typeof SIZES;
  /**
   * Show who verified the company on hover and focus (so the badge is in
   * the tab order). Without it the badge is just an image, named the same.
   */
  tooltip?: boolean;
  className?: string;
};

/**
 * A seal: filled dark with a check when the company is verified, a grey
 * outline with a question mark when it isn't yet. Hovering or focusing it
 * shows who verified the company's benefits, unless the tooltip is off;
 * screen readers get the same text as its name either way.
 */
export function VerifiedBadge({
  verified,
  size = "md",
  tooltip = true,
  className = "",
}: VerifiedBadgeProps) {
  const label = verified ? LABELS[verified] : UNVERIFIED_LABEL;
  return (
    <span
      tabIndex={tooltip ? 0 : undefined}
      className={`group inline-flex shrink-0 rounded-full ${tooltip ? "relative outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent hover:cursor-pointer" : ""} ${className}`.trim()}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 24 24"
        className={`${SIZES[size]} ${verified ? "text-ink" : "text-ink-secondary"}`}
      >
        <polygon
          points={SEAL}
          fill={verified ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d={verified ? CHECK : QUESTION}
          fill="none"
          className={verified ? "stroke-canvas" : "stroke-current"}
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {tooltip && (
        <span
          role="tooltip"
          aria-hidden
          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-sm font-medium text-ink-on-dark opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {label}
        </span>
      )}
    </span>
  );
}
