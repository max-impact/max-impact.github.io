import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

/** The site's main pages, in nav order. */
export const NAV_LINKS = [
  { href: "/about", label: "about" },
  { href: "/rankings", label: "rankings" },
  { href: "/programs", label: "programs" },
];

/** A main-nav link, shared by the desktop nav and the phone menu. */
export function NavLink({ className = "", ...props }: ComponentPropsWithoutRef<typeof Link>) {
  return (
    <Link
      className={`rounded font-bold text-ink no-underline transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`.trim()}
      {...props}
    />
  );
}
