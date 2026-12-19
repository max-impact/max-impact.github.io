import type { SortDirection } from "@/lib/companies/sort";

type SortIconProps = {
  /** The column's direction; without one, both arrows (the column can be sorted). */
  direction?: SortDirection;
  className?: string;
};

/** An up or down arrow for a sorted column, or an up-and-down pair for a sortable one. */
export function SortIcon({ direction, className = "size-3" }: SortIconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction !== "descending" && <path d={direction ? "M6 10V2M3 5l3-3 3 3" : "M3 4.5l3-3 3 3"} />}
      {direction !== "ascending" && <path d={direction ? "M6 2v8M3 7l3 3 3-3" : "M3 7.5l3 3 3-3"} />}
    </svg>
  );
}
