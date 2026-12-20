import { Logo } from "./Logo";

/**
 * The home page heading, "Max your impact", where "Max" is the logo linking
 * home. The label keeps the heading's accessible name as the visible words,
 * not the link's label.
 */
export function BrandTitle({ className = "" }: { className?: string }) {
  return (
    <h1
      aria-label="Max your impact"
      className={`flex items-center gap-2.5 text-4xl font-bold tracking-tight sm:text-5xl ${className}`.trim()}
    >
      <Logo /> <span>your impact</span>
    </h1>
  );
}
