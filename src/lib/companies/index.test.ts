import { compareCompanies, getCompanies, getTopCompanies } from ".";

describe("getTopCompanies", () => {
  it("returns every company, verified or not, best first", () => {
    const top = getTopCompanies();
    expect(top).toHaveLength(getCompanies().length);
    expect(top.some((company) => !company.verified)).toBe(true);
    for (let i = 1; i < top.length; i++) {
      const [a, b] = [top[i - 1], top[i]];
      expect(compareCompanies(a, b), `${a.name} before ${b.name}`).toBeLessThanOrEqual(0);
    }
  });

  it("stops at the limit", () => {
    expect(getTopCompanies(3)).toHaveLength(3);
  });
});
