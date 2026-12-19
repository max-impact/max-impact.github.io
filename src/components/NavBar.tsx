import { Logo } from "./Logo";

export function NavBar() {
  return (
    <header className="flex items-center gap-4 px-6 pt-5 sm:px-10">
      <Logo />
      {/* Rule line echoing tarinrickett.github.io */}
      <div aria-hidden className="h-1 flex-1 rounded-full bg-line" />
    </header>
  );
}
