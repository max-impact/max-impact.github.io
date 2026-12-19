import type { ReactNode } from "react";

/** Page body without a card: one centered column, as wide as PageCard. */
export function PageColumn({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-10 sm:py-16">
      <div className="w-full max-w-xl">{children}</div>
    </main>
  );
}
