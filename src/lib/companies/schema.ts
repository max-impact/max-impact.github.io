import { z } from "zod";

/**
 * Three-state benefit status, so "we don't know" never reads as "no program".
 * Sheet codes: Y -> program, N -> none, U (or blank) -> unknown.
 */
export const BenefitStatusSchema = z.enum(["program", "none", "unknown"]);
export type BenefitStatus = z.infer<typeof BenefitStatusSchema>;

/** Free display text from the Sheet, e.g. "1:1" or "$10,000 (combined with donation match)". */
const DetailText = z.string().min(1).optional();

/**
 * How a benefit compares with other companies' (Sheet columns "Relative Rank:
 * Donation Match", "Relative Rank: Volunteer Match" and "Relative Rank:
 * VTO"): S is offered but
 * relatively low, M is pretty good, L is top tier. Absent when the Sheet has
 * no tier for it.
 */
export const TierSchema = z.enum(["S", "M", "L"]);
export type Tier = z.infer<typeof TierSchema>;

/**
 * Who confirmed the company's benefits. Sheet columns "Official Verified" and
 * "Employee Verified"; only a "Y" counts. Absent when neither is "Y".
 */
export const VerificationSchema = z.enum(["company", "employee", "both"]);
export type Verification = z.infer<typeof VerificationSchema>;

export const CompanySchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  verified: VerificationSchema.optional(),
  /**
   * Sheet column "Rank": a finer-grained score, higher first. Breaks ties
   * between companies with the same tier score. Absent when blank.
   */
  rank: z.number().nonnegative().optional(),
  donationMatch: z.object({
    status: BenefitStatusSchema,
    ratio: DetailText,
    annualMax: DetailText,
    tier: TierSchema.optional(),
  }),
  volunteerMatch: z.object({
    status: BenefitStatusSchema,
    grantPerHour: DetailText,
    annualMax: DetailText,
    tier: TierSchema.optional(),
  }),
  volunteerTimeOff: z.object({
    status: BenefitStatusSchema,
    /** Days off a year, usually a bare number ("2.5"); the Sheet may say more. */
    paidTime: DetailText,
    tier: TierSchema.optional(),
  }),
});
export type Company = z.infer<typeof CompanySchema>;

/** The committed data file: companies sorted by name, slugs unique. */
export const CompaniesSchema = z
  .array(CompanySchema)
  .superRefine((companies, ctx) => {
    const seen = new Set<string>();
    for (const { slug } of companies) {
      if (seen.has(slug)) {
        ctx.addIssue({ code: "custom", message: `Duplicate slug "${slug}"` });
      }
      seen.add(slug);
    }
  });
