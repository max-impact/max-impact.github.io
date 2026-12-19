import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { SortDirection } from "@/lib/companies/sort";
import { SortIcon } from "./SortIcon";

type SortableHeaderProps = Omit<ComponentPropsWithoutRef<"th">, "onClick"> & {
  children: ReactNode;
  /** The accessible name, when the visible heading isn't one ("#"). */
  label?: string;
  /** This column's direction when the table is sorted by it, else undefined. */
  direction?: SortDirection;
  onSort: () => void;
};

/**
 * A column heading that sorts the table when clicked, with an arrow for the
 * current direction (a faint pair of arrows while the table is sorted by
 * another column). The arrow is decoration: aria-sort says the direction.
 * The arrow wraps with the heading's last word.
 */
export function SortableHeader({ children, label, direction, onSort, className = "", ...props }: SortableHeaderProps) {
  return (
    <th scope="col" aria-label={label} aria-sort={direction ?? "none"} className={className} {...props}>
      <button
        type="button"
        aria-label={label}
        onClick={onSort}
        className="cursor-pointer whitespace-nowrap rounded-sm font-semibold [text-transform:inherit] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {/* No wrapping between the heading and its arrow; the heading itself still wraps. */}
        <span className="whitespace-normal">{children}</span>
        {/* A word joiner, so the arrow can't wrap away from the last word. */}
        {"\u2060"}
        <SortIcon
          direction={direction}
          className={`ml-0.5 inline size-3 align-[-0.1em] ${direction ? "text-accent" : "opacity-40"}`}
        />
      </button>
    </th>
  );
}
