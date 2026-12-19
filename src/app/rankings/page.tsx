import type { Metadata } from "next";
import { BrandTitle } from "@/components/BrandTitle";
import { PageColumn } from "@/components/PageColumn";
import { TopCompaniesTable } from "@/components/TopCompaniesTable";
import { getTopVerifiedCompanies } from "@/lib/companies";

export const metadata: Metadata = {
  title: "Verified company rankings | Max your impact",
  description:
    "Every verified company, ranked by how well it matches donations, matches volunteer hours, and gives paid time off to volunteer.",
};

export default function RankingsPage() {
  return (
    <PageColumn>
      <BrandTitle as="p" />
      <h1 id="rankings-heading" className="mt-10 text-3xl font-bold italic tracking-tight">
        Verified company rankings
      </h1>
      <p className="mt-2 leading-relaxed text-ink-secondary">
        Every company whose benefits we&apos;ve verified, best first.
      </p>
      <TopCompaniesTable
        companies={getTopVerifiedCompanies()}
        aria-labelledby="rankings-heading"
        className="mt-6"
      />
    </PageColumn>
  );
}
