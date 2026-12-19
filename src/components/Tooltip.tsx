import type { ReactNode } from "react";

type TooltipProps = {
  /** Shown above the children while a mouse hovers them. */
  text: string;
  children: ReactNode;
  className?: string;
};

/**
 * A small note above its children on mouse hover, with a pointer cursor to
 * show there is something to see (touch screens don't show it). It is
 * hidden from screen readers, so put the same information in the children's
 * accessible name.
 */
export function Tooltip({ text, children, className = "" }: TooltipProps) {
  return (
    <span className={`group/tooltip relative inline-flex cursor-pointer ${className}`.trim()}>
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 hidden w-max max-w-48 -translate-x-1/2 rounded-lg bg-ink px-2 py-1 text-center text-xs font-medium text-canvas group-hover/tooltip:block"
      >
        {text}
      </span>
    </span>
  );
}
