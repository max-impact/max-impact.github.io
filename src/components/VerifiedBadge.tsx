import type { Verification } from "@/lib/companies";

const LABELS: Record<Verification, string> = {
  company: "Company verified",
  employee: "Employee verified",
  both: "Company and employee verified",
};

/** A 12-point seal around (12, 12); its corners are softened by a round stroke. */
const SEAL = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 10.5 : 8.6;
  const angle = (i * Math.PI) / 12 - Math.PI / 2;
  return `${(12 + r * Math.cos(angle)).toFixed(2)},${(12 + r * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

type VerifiedBadgeProps = { verified: Verification; className?: string };

/**
 * A filled verified seal. Hovering or focusing it shows who verified the
 * company's benefits; screen readers get the same text as its name.
 */
export function VerifiedBadge({ verified, className = "" }: VerifiedBadgeProps) {
  const label = LABELS[verified];
  return (
    <span
      tabIndex={0}
      className={`group relative inline-flex shrink-0 rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent hover:cursor-pointer ${className}`.trim()}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 24 24"
        className="size-7 text-ink"
      >
        <polygon
          points={SEAL}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M7.8 12.3l2.8 2.8 5.6-5.8"
          fill="none"
          className="stroke-canvas"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        role="tooltip"
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-sm font-medium text-ink-on-dark opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
