import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandTitle } from "@/components/BrandTitle";
import { CompanyBenefits } from "@/components/CompanyBenefits";
import { CompanySearchForm } from "@/components/CompanySearchForm";
import { PageCard } from "@/components/PageCard";
import { getCompany, getCompanyOptions, getCompanySlugs } from "@/lib/companies";

type CompanyPageProps = { params: Promise<{ slug: string }> };

// Every company page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getCompanySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CompanyPageProps): Promise<Metadata> {
  const company = getCompany((await params).slug);
  if (!company) return {};
  return {
    title: `${company.name} donation matching, volunteer grants and volunteer time off | Max your impact`,
    description: `Does ${company.name} match donations, match volunteer hours, or give paid time off to volunteer? See its benefits.`,
  };
}

export default async function CompanyPage({ params }: CompanyPageProps) {
  const company = getCompany((await params).slug);
  if (!company) notFound();

  return (
    <PageCard>
      <BrandTitle as="p" />
      <CompanySearchForm
        companies={getCompanyOptions()}
        compact
        className="mt-6"
      />
      <h1 className="mt-10 text-3xl font-bold italic tracking-tight">
        {company.name}
      </h1>
      <CompanyBenefits company={company} className="mt-4" />
    </PageCard>
  );
}
