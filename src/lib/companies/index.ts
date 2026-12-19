import data from "../../../data/companies.json";
import { CompaniesSchema, type Company } from "./schema";
import type { CompanyOption } from "./search";

export type { BenefitStatus, Company, Verification } from "./schema";

// Validated once at build time, so a bad data file fails the build.
const companies: Company[] = CompaniesSchema.parse(data);

export function getCompanies(): Company[] {
  return companies;
}

export function getCompany(slug: string): Company | undefined {
  return companies.find((company) => company.slug === slug);
}

export function getCompanySlugs(): string[] {
  return companies.map((company) => company.slug);
}

/** Slug and name of every company, for the search box's suggestions. */
export function getCompanyOptions(): CompanyOption[] {
  return companies.map(({ slug, name }) => ({ slug, name }));
}

/** Verified companies, highest rank first (ties by name); all of them unless `limit` is given. */
export function getTopVerifiedCompanies(limit?: number): Company[] {
  return companies
    .filter((company) => company.verified)
    .sort(
      (a, b) =>
        (b.rank ?? 0) - (a.rank ?? 0) || a.name.localeCompare(b.name),
    )
    .slice(0, limit);
}
