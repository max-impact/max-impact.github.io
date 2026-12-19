import type { Company, Tier } from "./schema";

/**
 * Points per benefit, the same steps as its heart: a third, two-thirds, full.
 * A benefit offered without a tier counts as S: offered, but we can't vouch
 * for how good it is.
 */
const TIER_POINTS = { S: 1, M: 2, L: 3 } as const satisfies Record<Tier, number>;

/**
 * A company's score, 0 to 9: each of its three benefits counts equally, 0
 * when not offered (or unknown), otherwise the points for its tier.
 */
export function tierScore(company: Company): number {
  return [company.donationMatch, company.volunteerMatch, company.volunteerTimeOff]
    .map((benefit): number => (benefit.status === "program" ? TIER_POINTS[benefit.tier ?? "S"] : 0))
    .reduce((sum, points) => sum + points, 0);
}

/**
 * Best first: higher score, then the Sheet's finer-grained "Rank" (higher
 * first, blank as 0), then name.
 */
export function compareCompanies(a: Company, b: Company): number {
  return (
    tierScore(b) - tierScore(a) ||
    (b.rank ?? 0) - (a.rank ?? 0) ||
    a.name.localeCompare(b.name)
  );
}
