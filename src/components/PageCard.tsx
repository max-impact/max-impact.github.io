import type { ReactNode } from "react";
import { Card } from "./Card";

type PageCardProps = {
  children: ReactNode;
  /**
   * Sections below the card, outside it, at the same width. When given, the
   * card fills nearly the first screen so only the top of these peeks in.
   */
  after?: ReactNode;
};

/** Page body: a single floating card centered in the space below the nav. */
export function PageCard({ children, after }: PageCardProps) {
  return (
    <main className="flex flex-1 flex-col items-center px-6">
      <div
        className={`flex w-full flex-1 items-center justify-center py-10 sm:py-16 ${after ? "min-h-[calc(100svh-7rem)]" : ""}`.trim()}
      >
        <Card floating className="w-full max-w-xl">
          {children}
        </Card>
      </div>
      {after && <div className="w-full max-w-xl pb-16">{after}</div>}
    </main>
  );
}
