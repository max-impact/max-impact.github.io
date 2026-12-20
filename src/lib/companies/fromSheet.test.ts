import { companiesFromSheet } from "./fromSheet";

const HEADER = [
  "Company",
  "[DEPRECATED] Notes",
  "Donation Match",
  "Donation Match: Ratio",
  "Donation Match: Max",
  "Volunteer Match",
  "Volunteer Match: Hourly Grant",
  "Volunteer Match: Max",
  "VTO",
  "VTO: Paid Days",
  "Verified: Company",
  "Verified: Employee",
  "Donation Match: Notes",
  "Donation Match: Rank",
  "Volunteer Match: Rank",
  "VTO: Rank",
  "Volunteer Match: Notes",
  "VTO: Notes",
  "[DEPRECATED] Official Verified",
  "Verified: Company Source",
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

  it("keeps each benefit's notes, line breaks included, only when it is offered", () => {
    const [company] = companiesFromSheet([
      HEADER,
      row(
        "Acme", "", "Y", "", "", "N", "", "", "Y", "1", "", "",
        "\"Quote one.\"\nhttps://example.com", "", "", "", "Volunteer note", "  VTO note  ",
      ),
    ]);
    expect(company.donationMatch.notes).toBe("\"Quote one.\"\nhttps://example.com");
    expect(company.volunteerMatch).toEqual({ status: "none" });
    expect(company.volunteerTimeOff.notes).toBe("VTO note");
  });

  it.each([
    ["https://example.com/giving", ["https://example.com/giving"]],
    [" https://a.example.com\nhttp://b.example.com ", ["https://a.example.com", "http://b.example.com"]],
    ["Source", undefined],
    ["", undefined],
  ])("source cell %j: sources are %j", (cell, sources) => {
    const [company] = companiesFromSheet([
      HEADER,
      row("Acme", "", "Y", "", "", "N", "", "", "N", "", "", "", "", "", "", "", "", "", "", cell),
    ]);
    expect(company.sources).toEqual(sources);
    if (!sources) expect(company).not.toHaveProperty("sources");
  });

  it("ignores [DEPRECATED] columns and no longer reads a Rank", () => {
    const [company] = companiesFromSheet([
      HEADER,
      row("Acme", "old notes", "Y", "", "", "N", "", "", "N", "", "", "", "", "", "", "", "", "", "Y"),
    ]);
    expect(company).not.toHaveProperty("verified");
    expect(company).not.toHaveProperty("rank");
    expect(company.donationMatch).toEqual({ status: "program" });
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
    ).toThrow(/Donation Match: Rank" has unexpected value "XL"/);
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
