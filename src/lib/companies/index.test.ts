import { compareCompanies, getCompanies, getTopVerifiedCompanies } from ".";

describe("getTopVerifiedCompanies", () => {
  it("returns only verified companies, best first", () => {
    const top = getTopVerifiedCompanies();
    expect(top.length).toBeGreaterThan(0);
    expect(top.every((company) => company.verified)).toBe(true);
    expect(top).toHaveLength(getCompanies().filter((c) => c.verified).length);
    for (let i = 1; i < top.length; i++) {
      const [a, b] = [top[i - 1], top[i]];
      expect(compareCompanies(a, b), `${a.name} before ${b.name}`).toBeLessThanOrEqual(0);
    }
  });

  it("stops at the limit", () => {
    expect(getTopVerifiedCompanies(3)).toHaveLength(3);
  });
});
