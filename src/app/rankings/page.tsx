import type { Metadata } from "next";
import { BrandTitle } from "@/components/BrandTitle";
import { PageColumn } from "@/components/PageColumn";
import { TopCompaniesTable } from "@/components/TopCompaniesTable";
import { getTopCompanies } from "@/lib/companies";

export const metadata: Metadata = {
  title: "Company rankings | Max your impact",
  description:
    "Every company, ranked by how well it matches donations, matches volunteer hours, and gives paid time off to volunteer.",
};

export default function RankingsPage() {
  return (
    <PageColumn>
      <BrandTitle as="p" />
      <h1 id="rankings-heading" className="mt-10 text-3xl font-bold italic tracking-tight">
        Company rankings
      </h1>
      <p className="mt-2 leading-relaxed text-ink-secondary">
        Every company we track, verified or not, best first.
      </p>
      <TopCompaniesTable
        companies={getTopCompanies()}
        aria-labelledby="rankings-heading"
        className="mt-6"
      />
    </PageColumn>
  );
}
