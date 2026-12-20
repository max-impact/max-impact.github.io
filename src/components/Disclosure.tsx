import type { ReactNode } from "react";
import { ChevronIcon } from "./ChevronIcon";

type DisclosureProps = {
  /** The always-visible label that toggles the content. */
  summary: string;
  children: ReactNode;
  className?: string;
};

/** Content hidden behind a label the reader can click to expand. Collapsed by default. */
export function Disclosure({ summary, children, className = "" }: DisclosureProps) {
  return (
    <details className={`group ${className}`.trim()}>
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1 rounded-sm text-sm font-semibold text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronIcon className="size-3 transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-1">{children}</div>
    </details>
  );
}
