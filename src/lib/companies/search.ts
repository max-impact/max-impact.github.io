import { slugify } from "./slug";

/** The little a client component needs to know about a company to find it. */
export type CompanyOption = { slug: string; name: string };

/**
 * The slug of the company the visitor typed, if we have it. Matching is by
 * slug, so case, spacing and punctuation don't matter.
 *
 * Kept apart from ./index so client components can use it without bundling
 * the company data.
 */
export function findCompanySlug(
  query: string,
  slugs: readonly string[],
): string | undefined {
  const slug = slugify(query);
  return slug && slugs.includes(slug) ? slug : undefined;
}

/**
 * Companies whose name matches what the visitor has typed so far, best first:
 * names that start with it, then names with a word that starts with it, then
 * names that merely contain it. Ties keep the input order (alphabetical).
 * Like findCompanySlug, case, spacing and punctuation don't matter.
 */
export function suggestCompanies(
  query: string,
  companies: readonly CompanyOption[],
  limit = 6,
): CompanyOption[] {
  const q = slugify(query);
  if (!q) return [];

  const ranked: { company: CompanyOption; rank: number }[] = [];
  for (const company of companies) {
    const slug = company.slug;
    const rank = slug.startsWith(q)
      ? 0
      : `-${slug}`.includes(`-${q}`)
        ? 1
        : slug.includes(q)
          ? 2
          : -1;
    if (rank >= 0) ranked.push({ company, rank });
  }

  // Array.prototype.sort is stable, so equal ranks keep their order.
  return ranked
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map(({ company }) => company);
}
