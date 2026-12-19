type BrandTitleProps = {
  /** h1 where the title is the page's heading; p where another heading is. */
  as?: "h1" | "p";
  className?: string;
};

/** "Max your impact", with "Max" in the accent color. */
export function BrandTitle({ as: Tag = "h1", className = "" }: BrandTitleProps) {
  return (
    <Tag
      className={`text-4xl font-bold tracking-tight sm:text-5xl ${className}`.trim()}
    >
      <span className="italic text-accent">Max</span> your impact
    </Tag>
  );
}
