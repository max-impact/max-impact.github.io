type MenuIconProps = {
  /** Shows an X, for closing the menu, in place of the three bars. */
  open?: boolean;
  className?: string;
};

/** A hamburger (three bars) that becomes an X when the menu is open. */
export function MenuIcon({ open = false, className = "size-7" }: MenuIconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}
