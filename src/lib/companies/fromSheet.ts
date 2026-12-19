import { CompaniesSchema, type BenefitStatus, type Company } from "./schema";
import { slugify } from "./slug";

/** Sheet columns the app reads, by header text. Every other column is ignored. */
const COLUMNS = {
  name: "Company",
  donationStatus: "Offers Donation Matching?",
  donationRatio: "Match",
  donationMax: "Maximum Donation Match",
  volunteerStatus: "Offers Volunteer Match?",
  volunteerRate: "Hourly Grant",
  volunteerMax: "Maximum Volunteer Match",
  vtoStatus: "Offers VTO?",
  vtoMax: "Maximum VTO",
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

      const donation = status("donationStatus");
      const volunteer = status("volunteerStatus");
      const vto = status("vtoStatus");

      return {
        slug: slugify(name),
        name,
        donationMatch: {
          status: donation,
          ...detailsIf(donation, {
            ratio: toDetail(cell("donationRatio")),
            annualMax: toDetail(cell("donationMax")),
          }),
        },
        volunteerMatch: {
          status: volunteer,
          ...detailsIf(volunteer, {
            grantPerHour: toDetail(cell("volunteerRate")),
            annualMax: toDetail(cell("volunteerMax")),
          }),
        },
        volunteerTimeOff: {
          status: vto,
          ...detailsIf(vto, { paidTime: toDetail(cell("vtoMax")) }),
        },
      } satisfies Company;
    })
    .filter((company): company is Company => !!company && hasAnyProgram(company))
    .sort((a, b) => a.name.localeCompare(b.name));

  return CompaniesSchema.parse(companies);
}
