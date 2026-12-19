import Link from "next/link";
import { AccentHearts } from "./AccentHearts";

function NavRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`h-1 rounded-full bg-ink ${className}`.trim()} />
  );
}

export function NavBar() {
  return (
    <header className="flex items-center gap-4 px-6 pt-5 sm:px-10">
      <NavRule className="flex-1" />
      {/* Desktop only for now; the phone nav will need its own design. */}
      <Link
        href="/rankings"
        className="hidden rounded font-bold text-ink no-underline transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:block"
      >
        rankings
      </Link>
      <NavRule className="hidden w-8 sm:block" />
      <AccentHearts />
    </header>
  );
}
