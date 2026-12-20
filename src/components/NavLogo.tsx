"use client";

import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

/**
 * Pages that leave out the "Max your impact" title, so the nav carries the
 * logo instead: a program's own page, e.g. /programs/wake/.
 */
export function showsNavLogo(pathname: string | null): boolean {
  return !!pathname && /^\/programs\/[^/]+\/?$/.test(pathname);
}

/** The logo, linking home, at the start of the nav on pages without a title. */
export function NavLogo() {
  if (!showsNavLogo(usePathname())) return null;
  return (
    <span className="text-2xl">
      <Logo />
    </span>
  );
}
