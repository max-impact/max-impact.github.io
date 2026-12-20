import { AccentHearts } from "./AccentHearts";
import { MobileMenu } from "./MobileMenu";
import { NAV_LINKS, NavLink } from "./NavLink";
import { NavLogo } from "./NavLogo";

function NavRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`h-1 rounded-full bg-ink ${className}`.trim()} />
  );
}

/**
 * Phone: logo (not on home), the hearts dead center (a 1fr/auto/1fr grid), and a menu
 * button on the right. From `sm` up: logo (not on home), the links, then the hearts.
 */
export function NavBar() {
  return (
    <header className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 pt-5 sm:flex sm:px-10">
      <div className="flex items-center gap-4 sm:flex-1">
        <NavLogo />
        <NavRule className="flex-1" />
      </div>
      <div className="sm:order-last">
        <AccentHearts />
      </div>
      <div className="flex items-center gap-4">
        <NavRule className="flex-1 sm:hidden" />
        <nav aria-label="Main" className="hidden gap-6 sm:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </nav>
        <NavRule className="hidden w-8 sm:block" />
        <MobileMenu />
      </div>
    </header>
  );
}
