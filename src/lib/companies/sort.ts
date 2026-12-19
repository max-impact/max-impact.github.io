import type { Company } from "./schema";

/** The rankings table's columns a visitor can sort by. */
export type SortKey = "rank" | "donationMatch" | "volunteerMatch" | "volunteerTimeOff";
export type SortDirection = "ascending" | "descending";
export type Sort = { key: SortKey; direction: SortDirection };

/** Best first, in the order the companies were given. */
export const DEFAULT_SORT: Sort = { key: "rank", direction: "ascending" };

/**
 * A plain amount as a number: "$10,000" -> 10000, "$12.50" -> 12.5, "2.5" ->
 * 2.5. Undefined for anything else ("15 hours (minimum)").
 */
export function parseAmount(value: string | undefined): number | undefined {
  const match = value?.trim().match(/^\$?(\d[\d,]*(\.\d+)?)$/);
  return match ? Number(match[1].replace(/,/g, "")) : undefined;
}

/**
 * The value a benefit column sorts by: donation match's annual max, volunteer
 * match's grant per hour, VTO's paid days. Undefined when the benefit isn't
 * offered or its value isn't a plain amount.
 */
export function benefitAmount(company: Company, key: Exclude<SortKey, "rank">): number | undefined {
  if (company[key].status !== "program") return undefined;
  switch (key) {
    case "donationMatch":
      return parseAmount(company.donationMatch.annualMax);
    case "volunteerMatch":
      return parseAmount(company.volunteerMatch.grantPerHour);
    case "volunteerTimeOff":
      return parseAmount(company.volunteerTimeOff.paidTime);
  }
}

/** The direction a column sorts in when first clicked: rank best first, amounts biggest first. */
export function firstDirection(key: SortKey): SortDirection {
  return key === "rank" ? "ascending" : "descending";
}

/** Clicking the current column flips it; another column starts in its first direction. */
export function nextSort(current: Sort, key: SortKey): Sort {
  if (current.key !== key) return { key, direction: firstDirection(key) };
  return { key, direction: current.direction === "ascending" ? "descending" : "ascending" };
}

/**
 * Companies (given best first) in the requested order. Companies without an
 * amount always go last, whichever the direction; ties keep the given order.
 */
export function sortCompanies(companies: Company[], { key, direction }: Sort): Company[] {
  const sign = direction === "ascending" ? 1 : -1;
  if (key === "rank") return sign === 1 ? companies : [...companies].reverse();
  return companies
    .map((company, rank) => ({ company, rank, amount: benefitAmount(company, key) }))
    .sort((a, b) => {
      if (a.amount === undefined || b.amount === undefined) {
        return (a.amount === undefined ? 1 : 0) - (b.amount === undefined ? 1 : 0) || a.rank - b.rank;
      }
      return sign * (a.amount - b.amount) || a.rank - b.rank;
    })
    .map(({ company }) => company);
}
