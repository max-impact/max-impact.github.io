import {
  CompaniesSchema,
  TierSchema,
  type BenefitStatus,
  type Company,
  type Tier,
  type Verification,
} from "./schema";
import { slugify } from "./slug";

/**
 * Sheet columns the app reads, by exact header text. Every other column,
 * including the "[DEPRECATED] ..." ones, is ignored.
 */
const COLUMNS = {
  name: "Company",
  donationStatus: "Donation Match",
  donationRatio: "Donation Match: Ratio",
  donationMax: "Donation Match: Max",
  donationTier: "Donation Match: Rank",
  donationNotes: "Donation Match: Notes",
  volunteerStatus: "Volunteer Match",
  volunteerRate: "Volunteer Match: Hourly Grant",
  volunteerMax: "Volunteer Match: Max",
  volunteerTier: "Volunteer Match: Rank",
  volunteerNotes: "Volunteer Match: Notes",
  vtoStatus: "VTO",
  vtoMax: "VTO: Paid Days",
  vtoTier: "VTO: Rank",
  vtoNotes: "VTO: Notes",
  officialVerified: "Verified: Company",
  employeeVerified: "Verified: Employee",
  sources: "Verified: Company Source",
} as const;

type Column = keyof typeof COLUMNS;

const STATUS_CODES: Record<string, BenefitStatus> = {
  Y: "program",
  N: "none",
  U: "unknown",
  "": "unknown",
};

function toStatus(code: string, company: string, column: string): BenefitStatus {
  const status = STATUS_CODES[code.trim().toUpperCase()];
  if (!status) {
    throw new Error(`${company}: "${column}" has unexpected value "${code}"`);
  }
  return status;
}

/** Display text, or undefined when the cell is empty or says "Unknown". */
function toDetail(value: string): string | undefined {
  const text = value.trim();
  return text && text.toLowerCase() !== "unknown" ? text : undefined;
}

/** Only "Y" counts as verified; any other value (blank, S, U, N) does not. */
function toVerification(official: string, employee: string): Verification | undefined {
  const yes = (value: string) => value.trim().toUpperCase() === "Y";
  if (yes(official) && yes(employee)) return "both";
  if (yes(official)) return "company";
  if (yes(employee)) return "employee";
  return undefined;
}

/**
 * The web links in a cell, one or more separated by whitespace. Anything else,
 * such as linked text whose link the CSV export drops ("Source"), is skipped.
 */
function toUrls(value: string): string[] | undefined {
  const urls = value.split(/\s+/).filter((word) => /^https?:\/\/\S+$/i.test(word));
  return urls.length > 0 ? urls : undefined;
}

/** S, M or L (any case), or undefined when the cell is empty. */
function toTier(value: string, company: string, column: string): Tier | undefined {
  const text = value.trim().toUpperCase();
  if (!text) return undefined;
  const tier = TierSchema.safeParse(text);
  if (!tier.success) {
    throw new Error(`${company}: "${column}" has unexpected value "${value}"`);
  }
  return tier.data;
}

/** Details are only kept for benefits the company offers. */
function detailsIf<T extends object>(status: BenefitStatus, details: T) {
  return status === "program" ? details : {};
}

function hasAnyProgram(company: Company): boolean {
  return [
    company.donationMatch,
    company.volunteerMatch,
    company.volunteerTimeOff,
  ].some((benefit) => benefit.status === "program");
}

/**
 * Turns Sheet rows (header row first) into validated companies, sorted by
 * name. Only companies that offer at least one of the three benefits are kept.
 */
export function companiesFromSheet(rows: string[][]): Company[] {
  const [header, ...body] = rows;
  const index = Object.fromEntries(
    Object.entries(COLUMNS).map(([key, title]) => {
      const i = header.findIndex((cell) => cell.trim() === title);
      if (i === -1) throw new Error(`Sheet is missing the "${title}" column`);
      return [key, i];
    }),
  ) as Record<Column, number>;

  const companies = body
    .map((row) => {
      const cell = (column: Column) => row[index[column]] ?? "";
      const name = cell("name").trim();
      if (!name) return undefined;
      const status = (column: Column) =>
        toStatus(cell(column), name, COLUMNS[column]);
      const tier = (column: Column) => toTier(cell(column), name, COLUMNS[column]);

      const donation = status("donationStatus");
      const volunteer = status("volunteerStatus");
      const vto = status("vtoStatus");
      const verified = toVerification(
        cell("officialVerified"),
        cell("employeeVerified"),
      );
      const sources = toUrls(cell("sources"));

      return {
        slug: slugify(name),
        name,
        ...(verified && { verified }),
        ...(sources && { sources }),
        donationMatch: {
          status: donation,
          ...detailsIf(donation, {
            ratio: toDetail(cell("donationRatio")),
            annualMax: toDetail(cell("donationMax")),
            tier: tier("donationTier"),
            notes: toDetail(cell("donationNotes")),
          }),
        },
        volunteerMatch: {
          status: volunteer,
          ...detailsIf(volunteer, {
            grantPerHour: toDetail(cell("volunteerRate")),
            annualMax: toDetail(cell("volunteerMax")),
            tier: tier("volunteerTier"),
            notes: toDetail(cell("volunteerNotes")),
          }),
        },
        volunteerTimeOff: {
          status: vto,
          ...detailsIf(vto, {
            paidTime: toDetail(cell("vtoMax")),
            tier: tier("vtoTier"),
            notes: toDetail(cell("vtoNotes")),
          }),
        },
      } satisfies Company;
    })
    .filter((company): company is Company => !!company && hasAnyProgram(company))
    .sort((a, b) => a.name.localeCompare(b.name));

  return CompaniesSchema.parse(companies);
}
