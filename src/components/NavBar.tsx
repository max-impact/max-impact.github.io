import Link from "next/link";
import { AccentHearts } from "./AccentHearts";
import { NavLogo } from "./NavLogo";

const LINKS = [
  { href: "/about", label: "about" },
  { href: "/rankings", label: "rankings" },
  { href: "/programs", label: "programs" },
];

function NavRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`h-1 rounded-full bg-ink ${className}`.trim()} />
  );
}

export function NavBar() {
  return (
    <header className="flex items-center gap-4 px-6 pt-5 sm:px-10">
      <NavLogo />
      <NavRule className="flex-1" />
      {/* Desktop only for now; the phone nav will need its own design. */}
      <nav aria-label="Main" className="hidden gap-6 sm:flex">
        {LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="rounded font-bold text-ink no-underline transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {label}
          </Link>
        ))}
      </nav>
      <NavRule className="hidden w-8 sm:block" />
      <AccentHearts />
    </header>
  );
}
