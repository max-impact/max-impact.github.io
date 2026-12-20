import { formatDollars } from "@/lib/dollars";

type CostBarProps = {
  /** The whole cost, in dollars. */
  total: number;
  /** Dollars the employer covers, filled in from the left. */
  covered: number;
  className?: string;
};

function Swatch({ className }: { className: string }) {
  return (
    <span aria-hidden className={`size-3 shrink-0 rounded-full border-2 border-accent ${className}`} />
  );
}

/**
 * A cost split like a progress bar: the employer's share in the accent, the
 * employee's in white, with the two amounts underneath.
 */
export function CostBar({ total, covered, className = "" }: CostBarProps) {
  const percent = total > 0 ? (covered / total) * 100 : 0;
  return (
    <div className={className}>
      <div
        aria-hidden
        className="h-6 overflow-hidden rounded-full border-2 border-accent bg-light"
      >
        <div
          className="h-full bg-accent transition-[width] duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <dl className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-2">
        <div className="flex items-center gap-2">
          <Swatch className="bg-accent" />
          <dt className="text-sm text-ink-secondary">Your employer</dt>
          <dd className="font-bold">{formatDollars(covered)}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Swatch className="bg-light" />
          <dt className="text-sm text-ink-secondary">You</dt>
          <dd className="font-bold">{formatDollars(total - covered)}</dd>
        </div>
      </dl>
    </div>
  );
}
