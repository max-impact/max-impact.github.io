/**
 * URL slug for a company name, as in the prototype: lowercase, "&" becomes
 * "and", and every other run of non-alphanumeric characters becomes a hyphen.
 * "Johnson & Johnson" -> "johnson-and-johnson".
 */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
