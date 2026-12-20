import type { ReactNode } from "react";
import { Card } from "./Card";

type SplitPageProps = {
  /** The page's title and intro. */
  header: ReactNode;
  /** The tool readers came for, on a floating card. */
  panel: ReactNode;
  /** Everything else about the page's subject. */
  children: ReactNode;
};

/**
 * Page body in two panes: the header and body on the left, a floating card on
 * the right. On narrow screens they stack, with the card between the header
 * and the body so it stays near the top.
 */
export function SplitPage({ header, panel, children }: SplitPageProps) {
  return (
    <main className="flex flex-1 justify-center px-6 py-10 sm:py-16">
      <div className="grid w-full max-w-xl content-start gap-10 lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-x-16">
        <div className="lg:col-start-1 lg:row-start-1">{header}</div>
        <Card floating className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          {panel}
        </Card>
        <div className="lg:col-start-1 lg:row-start-2">{children}</div>
      </div>
    </main>
  );
}
