import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { ChevronIcon } from "./ChevronIcon";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

/** The page's full URL. The site is exported with trailing slashes, so its URLs end in one. */
function canonicalUrl(href: string): string {
  return new URL(href.endsWith("/") ? href : `${href}/`, SITE_URL).href;
}

/**
 * The trail from home to this page, last crumb being the page itself. Also
 * emits it as BreadcrumbList structured data, so search results can show it.
 */
export function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, href }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: canonicalUrl(href),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="text-sm font-semibold text-ink-secondary">
      <JsonLd data={jsonLd} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {crumbs.map(({ name, href }, i) => {
          const current = i === crumbs.length - 1;
          return (
            <li key={href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronIcon className="size-3 -rotate-90" />}
              {current ? (
                <span aria-current="page" className="text-ink">
                  {name}
                </span>
              ) : (
                <Link
                  href={href}
                  className="rounded-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
