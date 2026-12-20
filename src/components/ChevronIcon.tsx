type ChevronIconProps = {
  className?: string;
};

/** A downward-pointing chevron, e.g. for something that expands. */
export function ChevronIcon({ className = "size-3" }: ChevronIconProps) {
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
      <path d="M3 4.5l3 3 3-3" />
    </svg>
  );
}
