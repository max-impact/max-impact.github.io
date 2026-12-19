import { BrandTitle } from "@/components/BrandTitle";
import { CompanySearchForm } from "@/components/CompanySearchForm";
import { PageCard } from "@/components/PageCard";
import { getCompanyOptions } from "@/lib/companies";

export default function Home() {
  return (
    <PageCard>
      <BrandTitle />
      <p className="mt-4 text-lg leading-relaxed text-ink-secondary">
        Find out if your employer matches donations, matches volunteer hours,
        or gives you paid time off to volunteer.
      </p>
      <CompanySearchForm companies={getCompanyOptions()} className="mt-6" />
    </PageCard>
  );
}
