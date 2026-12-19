import type { Company } from "./schema";
import { benefitAmount, nextSort, parseAmount, sortCompanies } from "./sort";

function company(slug: string, overrides: Partial<Company> = {}): Company {
  return {
    slug,
    name: slug,
    donationMatch: { status: "none" },
    volunteerMatch: { status: "none" },
    volunteerTimeOff: { status: "none" },
    ...overrides,
  };
}

const slugs = (companies: Company[]) => companies.map(({ slug }) => slug);

describe("parseAmount", () => {
  it.each([
    ["$10,000", 10000],
    ["$12.50", 12.5],
    ["2.5", 2.5],
    ["10", 10],
  ])("reads %s as %d", (value, amount) => {
    expect(parseAmount(value)).toBe(amount);
  });

  it.each(["15 hours (minimum)", "$250 per 25-49 hrs; $500 per 50+ hrs", "", undefined])(
    "has no amount for %j",
    (value) => {
      expect(parseAmount(value)).toBeUndefined();
    },
  );
});

describe("benefitAmount", () => {
  it("reads each benefit's sort field, only when offered", () => {
    const acme = company("acme", {
      donationMatch: { status: "program", annualMax: "$5,000" },
      volunteerMatch: { status: "program", grantPerHour: "$25.00", annualMax: "$1,000" },
      volunteerTimeOff: { status: "unknown" },
    });
    expect(benefitAmount(acme, "donationMatch")).toBe(5000);
    expect(benefitAmount(acme, "volunteerMatch")).toBe(25);
    expect(benefitAmount(acme, "volunteerTimeOff")).toBeUndefined();
  });
});

describe("nextSort", () => {
  it("starts a benefit biggest first, then flips it", () => {
    const first = nextSort({ key: "rank", direction: "ascending" }, "donationMatch");
    expect(first).toEqual({ key: "donationMatch", direction: "descending" });
    expect(nextSort(first, "donationMatch")).toEqual({ key: "donationMatch", direction: "ascending" });
  });

  it("starts rank best first", () => {
    expect(nextSort({ key: "volunteerMatch", direction: "descending" }, "rank")).toEqual({
      key: "rank",
      direction: "ascending",
    });
  });
});

describe("sortCompanies", () => {
  const vto = (paidTime?: string): Partial<Company> => ({
    volunteerTimeOff: { status: "program", ...(paidTime && { paidTime }) },
  });
  // Given best first.
  const companies = [
    company("none"),
    company("two", vto("2")),
    company("odd", vto("15 hours (minimum)")),
    company("five", vto("5")),
    company("also-two", vto("2")),
  ];

  it("keeps or reverses the given order by rank", () => {
    expect(slugs(sortCompanies(companies, { key: "rank", direction: "ascending" }))).toEqual(slugs(companies));
    expect(slugs(sortCompanies(companies, { key: "rank", direction: "descending" }))).toEqual(
      slugs(companies).reverse(),
    );
  });

  it("puts companies without an amount last either way, ties in rank order", () => {
    expect(slugs(sortCompanies(companies, { key: "volunteerTimeOff", direction: "descending" }))).toEqual([
      "five",
      "two",
      "also-two",
      "none",
      "odd",
    ]);
    expect(slugs(sortCompanies(companies, { key: "volunteerTimeOff", direction: "ascending" }))).toEqual([
      "two",
      "also-two",
      "five",
      "none",
      "odd",
    ]);
  });
});
