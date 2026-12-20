import type { ComponentPropsWithoutRef } from "react";

/** An underlined inline link to another site, opened in a new tab. */
export function TextLink({ className = "", ...props }: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`rounded-sm font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
      {...props}
    />
  );
}
