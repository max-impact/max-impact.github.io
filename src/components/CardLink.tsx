import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "./Card";

type CardLinkProps = {
  href: string;
  /** Classes for the card, e.g. its layout. It has no padding of its own. */
  className?: string;
  children: ReactNode;
};

/**
 * A whole card that links somewhere, tinted on hover. Children can use
 * `group-hover:` to react with it, e.g. to nudge an arrow.
 */
export function CardLink({ href, className = "", children }: CardLinkProps) {
  return (
    <Link
      href={href}
      className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <Card size="flush" className={`transition-colors group-hover:bg-accent-tint ${className}`.trim()}>
        {children}
      </Card>
    </Link>
  );
}

/** The "→" at the end of a CardLink's call to action; slides right on hover. */
export function CardLinkArrow() {
  return (
    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
      →
    </span>
  );
}
