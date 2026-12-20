import { z } from "zod";

/**
 * Three-state benefit status, so "we don't know" never reads as "no program".
 * Sheet codes: Y -> program, N -> none, U (or blank) -> unknown.
 */
export const BenefitStatusSchema = z.enum(["program", "none", "unknown"]);
export type BenefitStatus = z.infer<typeof BenefitStatusSchema>;

/** Free display text from the Sheet, e.g. "1:1", "$10,000" or a benefit's notes. */
const DetailText = z.string().min(1).optional();

/**
 * How a benefit compares with other companies' (Sheet columns "Donation Match:
 * Rank", "Volunteer Match: Rank" and "VTO: Rank"): S is offered but relatively
 * low, M is pretty good, L is top tier. Absent when the Sheet has no tier for it.
 */
export const TierSchema = z.enum(["S", "M", "L"]);
export type Tier = z.infer<typeof TierSchema>;

/**
 * Who confirmed the company's benefits. Sheet columns "Verified: Company" and
 * "Verified: Employee"; only a "Y" counts. Absent when neither is "Y".
 */
export const VerificationSchema = z.enum(["company", "employee", "both"]);
export type Verification = z.infer<typeof VerificationSchema>;

export const CompanySchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  verified: VerificationSchema.optional(),
  /** Links to where the company publishes its benefits (Sheet column "Verified: Company Source"). */
  sources: z.array(z.url()).min(1).optional(),
  donationMatch: z.object({
    status: BenefitStatusSchema,
    ratio: DetailText,
    annualMax: DetailText,
    tier: TierSchema.optional(),
    /** Details and quotes from the benefit's "Notes" column, line breaks kept. */
    notes: DetailText,
  }),
  volunteerMatch: z.object({
    status: BenefitStatusSchema,
    grantPerHour: DetailText,
    annualMax: DetailText,
    tier: TierSchema.optional(),
    /** Details and quotes from the benefit's "Notes" column, line breaks kept. */
    notes: DetailText,
  }),
  volunteerTimeOff: z.object({
    status: BenefitStatusSchema,
    /** Days off a year, usually a bare number ("2.5"); the Sheet may say more. */
    paidTime: DetailText,
    tier: TierSchema.optional(),
    /** Details and quotes from the benefit's "Notes" column, line breaks kept. */
    notes: DetailText,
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
