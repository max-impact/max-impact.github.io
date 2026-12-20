import type { ReactNode } from "react";
import { Card } from "./Card";

type PageCardProps = {
  children: ReactNode;
  /** Content above the card, outside it, at the same width, just below the nav. */
  before?: ReactNode;
  /**
   * Sections below the card, outside it, at the same width. With `centered`,
   * the card fills nearly the first screen so only the top of these peeks in.
   */
  after?: ReactNode;
  /**
   * Centers the card vertically in the space below the nav. Only for pages
   * where the card is the first thing below the nav (no `before`).
   */
  centered?: boolean;
};

/** Page body: a single floating card in one centered column below the nav. */
export function PageCard({ children, before, after, centered = false }: PageCardProps) {
  const cardArea = centered
    ? `flex flex-1 items-center justify-center ${after ? "min-h-[calc(100svh-7rem)]" : ""}`
    : "";
  return (
    <main className="flex flex-1 flex-col items-center px-6">
      {before && <div className="w-full max-w-xl pt-6 sm:pt-8">{before}</div>}
      <div className={`w-full max-w-xl py-10 sm:py-16 ${cardArea}`.trim()}>
        <Card floating className="w-full">
          {children}
        </Card>
      </div>
      {after && <div className="w-full max-w-xl pb-16">{after}</div>}
    </main>
  );
}
