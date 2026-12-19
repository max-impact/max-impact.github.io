import { Logo } from "./Logo";

type BrandTitleProps = {
  /** h1 where the title is the page's heading; p where another heading is. */
  as?: "h1" | "p";
  className?: string;
};

/**
 * "Max your impact", where "Max" is the logo linking home. The label keeps
 * the title's accessible name as the visible words, not the link's label.
 */
export function BrandTitle({ as: Tag = "h1", className = "" }: BrandTitleProps) {
  return (
    <Tag
      aria-label={Tag === "h1" ? "Max your impact" : undefined}
      className={`flex items-center gap-2.5 text-4xl font-bold tracking-tight sm:text-5xl ${className}`.trim()}
    >
      <Logo /> <span>your impact</span>
    </Tag>
  );
}
