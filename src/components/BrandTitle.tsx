import { Logo } from "./Logo";

type BrandTitleProps = {
  /** h1 where the title is the page's heading; p where another heading is. */
  as?: "h1" | "p";
  className?: string;
};

export function BrandTitle({ as: Tag = "h1", className = "" }: BrandTitleProps) {
  return (
    <h1
      className={`flex items-center gap-2.5 text-4xl font-bold tracking-tight sm:text-5xl ${className}`.trim()}
    >
      <Logo /> <span>your impact</span>
    </h1>
  );
}
