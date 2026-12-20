"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Logo } from "./Logo";
import { MenuIcon } from "./MenuIcon";
import { NAV_LINKS, NavLink } from "./NavLink";

const iconButton =
  "cursor-pointer rounded text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/**
 * The phone nav: a hamburger that opens a full-screen menu with the logo
 * and the main links. Closes on any link, the X, or Escape. Hidden from
 * `sm` up, where the links sit in the header itself.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    const toFocus = openButton.current;
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      toFocus?.focus();
    };
  }, [open]);

  // Following any link in the menu, the logo included, closes it.
  function closeOnLink(event: MouseEvent) {
    if ((event.target as Element).closest("a")) setOpen(false);
  }

  return (
    <div className="flex sm:hidden">
      <button
        ref={openButton}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={iconButton}
      >
        <MenuIcon />
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onClick={closeOnLink}
          className="fixed inset-0 z-50 flex flex-col bg-canvas px-6 pt-5"
        >
          {/* Same height as the nav row, so the logo and X sit where the nav's do. */}
          <div className="flex h-8 items-center justify-between">
            <span className="text-2xl">
              <Logo />
            </span>
            <button
              ref={closeButton}
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className={iconButton}
            >
              <MenuIcon open />
            </button>
          </div>
          <nav aria-label="Main" className="mt-16 flex flex-col gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <NavLink key={href} href={href} className="w-fit text-4xl">
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
