import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyBenefits } from "@/components/CompanyBenefits";
import { CompanyNotes } from "@/components/CompanyNotes";
import { CompanySearchForm } from "@/components/CompanySearchForm";
import { FeaturedPrograms } from "@/components/FeaturedPrograms";
import { PageCard } from "@/components/PageCard";
import { VerifiedBadge } from "@/components/VerifiedBadge";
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
    <PageCard
      before={
        <CompanySearchForm
          key={company.slug}
          companies={getCompanyOptions()}
          defaultQuery={company.name}
          compact
        />
      }
      after={<FeaturedPrograms company={company} />}
    >
      <div className="flex items-center gap-2">
        <h1 className="text-3xl font-bold italic tracking-tight">
          {company.name}
        </h1>
        <VerifiedBadge verified={company.verified} />
      </div>
      <CompanyBenefits company={company} className="mt-4" />
      <CompanyNotes company={company} className="mt-4" />
    </PageCard>
  );
}
