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
