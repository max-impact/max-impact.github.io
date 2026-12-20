import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const className =
  "rounded-sm font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type TextLinkProps = ComponentPropsWithoutRef<"a"> & { href: string };

/**
 * An underlined inline link. A path on this site ("/company/adobe/") opens in
 * place; a link to another site opens in a new tab.
 */
export function TextLink({ href, className: extra = "", ...props }: TextLinkProps) {
  const classes = `${className} ${extra}`.trim();
  if (href.startsWith("/")) {
    return <Link href={href} className={classes} {...props} />;
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      {...props}
    />
  );
}
