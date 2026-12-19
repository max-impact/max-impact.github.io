import { slugify } from "./slug";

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
