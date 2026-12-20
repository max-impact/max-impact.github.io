"use client";

import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

/** The nav's logo, left out on home, where the big "Max your impact" title already carries it. */
export function NavLogo() {
  if (usePathname() === "/") return null;
  return (
    <span className="text-2xl">
      <Logo />
    </span>
  );
}
