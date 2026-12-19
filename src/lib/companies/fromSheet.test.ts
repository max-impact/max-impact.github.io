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
  "Maximum VTO",
  "Official Verified",
  "Employee Verified",
  "Rank",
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

  it("rejects a rank that is not a whole number", () => {
    expect(() =>
      companiesFromSheet([
        HEADER,
        row("Acme", "", "Y", "", "", "N", "", "", "N", "", "", "", "high"),
      ]),
    ).toThrow(/Rank" has unexpected value "high"/);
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
