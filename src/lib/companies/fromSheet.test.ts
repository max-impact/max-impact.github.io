import { companiesFromSheet } from "./fromSheet";

const HEADER = [
  "Company",
  "Notes",
  "Offers Donation Matching?",
  "Match",
  "Maximum Donation Match",
  "Offers Volunteer Match?",
  "Hourly Grant",
  "Maximum Volunteer Match",
  "Offers VTO?",
  "Maximum VTO Days",
  "Official Verified",
  "Employee Verified",
  "Rank",
  "Relative Rank: Donation Match",
  "Relative Rank: Volunteer Match",
  "Relative Rank: VTO",
];

const row = (...cells: string[]) => cells;

describe("companiesFromSheet", () => {
  it("maps columns by header and keeps details only for offered benefits", () => {
    const [company] = companiesFromSheet([
      HEADER,
      row("LinkedIn", "internal", "Y", "1:1", "$15,000", "Y", "$10.00", "Unknown", "U", "Not stated"),
    ]);
    expect(company).toEqual({
      slug: "linkedin",
      name: "LinkedIn",
      donationMatch: { status: "program", ratio: "1:1", annualMax: "$15,000" },
      volunteerMatch: { status: "program", grantPerHour: "$10.00" },
      volunteerTimeOff: { status: "unknown" },
    });
  });

  it("keeps only companies with at least one Y, sorted by name", () => {
    const companies = companiesFromSheet([
      HEADER,
      row("Zillow", "", "N", "", "", "N", "", "", "Y", "8 hours"),
      row("Uber", "", "N", "", "", "N", "", "", "U", ""),
      row("Walmart"),
      row("Acme", "", "U", "", "", "Y", "", "", "N", ""),
      row(""),
    ]);
    expect(companies.map((c) => c.name)).toEqual(["Acme", "Zillow"]);
  });

  it.each([
    ["Y", "", "company"],
    ["", "y", "employee"],
    ["Y", "Y", "both"],
    ["S", "N", undefined],
    ["", "", undefined],
  ])("official %j, employee %j: verified is %s", (official, employee, verified) => {
    const [company] = companiesFromSheet([
      HEADER,
      row("Acme", "", "Y", "", "", "N", "", "", "N", "", official, employee),
    ]);
    expect(company.verified).toBe(verified);
    if (!verified) expect(company).not.toHaveProperty("verified");
  });

  it.each([
    ["10000", 10000],
    ["1,500", 1500],
    ["1,502.5", 1502.5],
    ["0", 0],
    ["", undefined],
  ])("rank %j is %s", (cell, rank) => {
    const [company] = companiesFromSheet([
      HEADER,
      row("Acme", "", "Y", "", "", "N", "", "", "N", "", "", "", cell),
    ]);
    expect(company.rank).toBe(rank);
    if (rank === undefined) expect(company).not.toHaveProperty("rank");
  });

  it("rejects a rank that is not a number", () => {
    expect(() =>
      companiesFromSheet([
        HEADER,
        row("Acme", "", "Y", "", "", "N", "", "", "N", "", "", "", "high"),
      ]),
    ).toThrow(/Rank" has unexpected value "high"/);
  });

  it.each([
    ["Y", "L", "L"],
    ["Y", " m ", "M"],
    ["Y", "", undefined],
    ["N", "S", undefined],
  ])("donation %j with tier %j: tier is %s", (status, cell, tier) => {
    const [company] = companiesFromSheet([
      HEADER,
      row("Acme", "", status, "", "", "Y", "", "", "N", "", "", "", "", cell),
    ]);
    expect(company.donationMatch.tier).toBe(tier);
  });

  it("reads each benefit's tier from its own column", () => {
    const [company] = companiesFromSheet([
      HEADER,
      row("Acme", "", "Y", "", "", "Y", "", "", "Y", "2.5", "", "", "", "S", "L", "M"),
    ]);
    expect(company.donationMatch.tier).toBe("S");
    expect(company.volunteerMatch.tier).toBe("L");
    expect(company.volunteerTimeOff).toEqual({ status: "program", paidTime: "2.5", tier: "M" });
  });

  it("rejects a tier other than S, M or L", () => {
    expect(() =>
      companiesFromSheet([
        HEADER,
        row("Acme", "", "Y", "", "", "N", "", "", "N", "", "", "", "", "XL"),
      ]),
    ).toThrow(/Relative Rank: Donation Match" has unexpected value "XL"/);
  });

  it("rejects unexpected status codes and duplicate slugs", () => {
    expect(() =>
      companiesFromSheet([HEADER, row("Acme", "", "maybe")]),
    ).toThrow(/unexpected value "maybe"/);
    expect(() =>
      companiesFromSheet([
        HEADER,
        row("A&B", "", "Y"),
        row("A and B", "", "Y"),
      ]),
    ).toThrow(/Duplicate slug.*a-and-b/);
  });

  it("fails when a required column is missing", () => {
    expect(() => companiesFromSheet([["Company"]])).toThrow(/missing/);
  });
});
