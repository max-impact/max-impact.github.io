import { BrandTitle } from "@/components/BrandTitle";
import { ButtonLink } from "@/components/Button";
import { CompanySearchForm } from "@/components/CompanySearchForm";
import { FeaturedPrograms } from "@/components/FeaturedPrograms";
import { PageCard } from "@/components/PageCard";
import { TopCompaniesTable } from "@/components/TopCompaniesTable";
import { getCompanyOptions, getTopCompanies } from "@/lib/companies";

export default function Home() {
  return (
    <PageCard
      centered
      after={
        <>
          <section aria-label="Top companies">
            <TopCompaniesTable
              companies={getTopCompanies(10)}
              caption="Top companies"
            />
            <div className="mt-6 flex justify-end">
              <ButtonLink href="/rankings" variant="tertiary">
                See all →
              </ButtonLink>
            </div>
          </section>
          <FeaturedPrograms className="mt-10" />
        </>
      }
    >
      <BrandTitle />
      <p className="mt-4 text-lg leading-relaxed text-ink-secondary">
        Find out if your employer matches donations, matches volunteer hours,
        or gives you paid time off to volunteer.
      </p>
      <CompanySearchForm companies={getCompanyOptions()} className="mt-6" />
    </PageCard>
  );
}
