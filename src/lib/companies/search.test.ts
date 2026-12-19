import { findCompanySlug } from "./search";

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
