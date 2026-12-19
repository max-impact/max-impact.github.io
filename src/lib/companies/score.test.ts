import type { Company } from "./schema";
import { compareCompanies, tierScore } from "./score";

const company = (name: string, overrides: Partial<Company> = {}): Company => ({
  slug: name.toLowerCase(),
  name,
  donationMatch: { status: "none" },
  volunteerMatch: { status: "none" },
  volunteerTimeOff: { status: "none" },
  ...overrides,
});

describe("tierScore", () => {
  it("adds S 1, M 2 and L 3 across the three benefits", () => {
    expect(
      tierScore(
        company("Acme", {
          donationMatch: { status: "program", tier: "L" },
          volunteerMatch: { status: "program", tier: "M" },
          volunteerTimeOff: { status: "program", tier: "S" },
        }),
      ),
    ).toBe(6);
  });

  it("counts an untiered benefit as S, and unknown or none as 0", () => {
    expect(
      tierScore(
        company("Acme", {
          donationMatch: { status: "program" },
          volunteerMatch: { status: "unknown" },
        }),
      ),
    ).toBe(1);
  });
});

describe("compareCompanies", () => {
  it("puts breadth ahead of one top benefit, then breaks ties by Rank, then name", () => {
    const narrow = company("Narrow", { rank: 20000, donationMatch: { status: "program", tier: "L" } });
    const broad = company("Broad", {
      rank: 1000,
      donationMatch: { status: "program", tier: "S" },
      volunteerMatch: { status: "program", tier: "M" },
      volunteerTimeOff: { status: "program", tier: "S" },
    });
    const tiedLower = company("Zed", { rank: 5000, volunteerTimeOff: { status: "program", tier: "L" } });
    const tiedA = company("Alpha", { volunteerTimeOff: { status: "program", tier: "L" } });
    const tiedB = company("Beta", { volunteerTimeOff: { status: "program", tier: "L" } });
    expect([tiedB, narrow, tiedA, tiedLower, broad].sort(compareCompanies).map((c) => c.name)).toEqual([
      "Broad",
      "Narrow",
      "Zed",
      "Alpha",
      "Beta",
    ]);
  });
});
