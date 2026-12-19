import { Logo } from "./Logo";
import { AccentHearts } from "./AccentHearts";

export function NavBar() {
  return (
    <header className="flex items-center gap-4 px-6 pt-5 sm:px-10">
      <Logo />
      <div aria-hidden className="h-1 flex-1 rounded-full bg-ink" />
      <AccentHearts />
    </header>
  );
}
