import { getCompanies, getTopVerifiedCompanies } from ".";

describe("getTopVerifiedCompanies", () => {
  it("returns only verified companies, highest rank first, ties by name", () => {
    const top = getTopVerifiedCompanies(100);
    expect(top.length).toBeGreaterThan(0);
    expect(top.every((company) => company.verified)).toBe(true);
    expect(top).toHaveLength(getCompanies().filter((c) => c.verified).length);
    for (let i = 1; i < top.length; i++) {
      const [a, b] = [top[i - 1], top[i]];
      const ordered =
        (a.rank ?? 0) > (b.rank ?? 0) ||
        ((a.rank ?? 0) === (b.rank ?? 0) && a.name.localeCompare(b.name) <= 0);
      expect(ordered, `${a.name} before ${b.name}`).toBe(true);
    }
  });

  it("stops at the limit", () => {
    expect(getTopVerifiedCompanies(3)).toHaveLength(3);
  });
});
