import type { ReactNode } from "react";
import { Card } from "./Card";

/** Page body: a single floating card centered in the space below the nav. */
export function PageCard({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <Card floating className="w-full max-w-xl">
        {children}
      </Card>
    </main>
  );
}
