import { findCompanySlug, suggestCompanies } from "./search";

const slugs = ["linkedin", "johnson-and-johnson"];

describe("findCompanySlug", () => {
  it("matches regardless of case, spacing and punctuation", () => {
    expect(findCompanySlug("LinkedIn", slugs)).toBe("linkedin");
    expect(findCompanySlug("  johnson & johnson ", slugs)).toBe(
      "johnson-and-johnson",
    );
  });

  it("returns undefined for unknown or empty input", () => {
    expect(findCompanySlug("acme", slugs)).toBeUndefined();
    expect(findCompanySlug("   ", slugs)).toBeUndefined();
  });
});

describe("suggestCompanies", () => {
  const companies = [
    { slug: "american-express", name: "American Express" },
    { slug: "bank-of-america", name: "Bank of America" },
    { slug: "camerica", name: "Camerica" },
    { slug: "johnson-and-johnson", name: "Johnson & Johnson" },
  ];
  const names = (query: string, limit?: number) =>
    suggestCompanies(query, companies, limit).map((c) => c.name);

  it("ranks name prefix, then word prefix, then anywhere", () => {
    expect(names("america")).toEqual([
      "American Express",
      "Bank of America",
      "Camerica",
    ]);
  });

  it("ignores case and punctuation", () => {
    expect(names("JOHNSON &")).toEqual(["Johnson & Johnson"]);
  });

  it("returns nothing for empty input and respects the limit", () => {
    expect(names("  ")).toEqual([]);
    expect(names("a", 2)).toHaveLength(2);
  });
});
