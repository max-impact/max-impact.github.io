"use client";

import { useEffect, useState } from "react";
import { daysText } from "@/lib/companies/format";
import { findCompanySlug, type CompanyOption } from "@/lib/companies/search";
import { formatDollars } from "@/lib/dollars";
import {
  estimateProgram,
  type BenefitEstimate,
  type MatchBenefits,
} from "@/lib/programs/estimate";
import type { Program } from "@/lib/programs/types";
import { CompanySearchForm } from "./CompanySearchForm";
import { CostBar } from "./CostBar";
import { Stat } from "./Stat";
import { TextLink } from "./TextLink";

export type CalculatorCompany = CompanyOption & MatchBenefits;

type ProgramCostCalculatorProps = {
  program: Program;
  /** Every company we know the benefits of, in display order. */
  companies: readonly CalculatorCompany[];
  className?: string;
};

/** Why a benefit counts for nothing, by what we know about it. */
const UNAVAILABLE_NOTE = {
  none: "Benefit not offered by this employer",
  unknown: "We couldn’t confirm this benefit",
  program: "Offered, but we don’t know the amount",
} as const;

function days(count: number) {
  return daysText(String(count));
}

/** A benefit's Stat: in the accent when it counts, greyed out when it doesn't. */
function BenefitStat({
  estimate,
  value,
  label,
  note,
}: {
  estimate: BenefitEstimate;
  value: string;
  label: string;
  /** Replaces the default note: the assumption, or why it doesn't count. */
  note?: string;
}) {
  return estimate.amount > 0 ? (
    <Stat value={value} label={label} note={note ?? estimate.assumption} />
  ) : (
    <Stat
      value={value}
      label={label}
      variant="unavailable"
      note={note ?? UNAVAILABLE_NOTE[estimate.status]}
    />
  );
}

/**
 * Asks who the visitor works for, then shows what a program would cost them
 * after their employer's donation and volunteer matching, and how much PTO
 * volunteer time off would save them.
 */
export function ProgramCostCalculator({
  program,
  companies,
  className = "",
}: ProgramCostCalculatorProps) {
  const [company, setCompany] = useState<CalculatorCompany>();
  /** The company a shared link named, which the search box starts with. */
  const [linked, setLinked] = useState<CalculatorCompany>();
  const estimate = estimateProgram(program, company);
  const discounted = estimate.employerPays > 0;

  // A link like ?company=intuit picks the employer. Read after the first
  // render, so the page can still be built ahead of time without the URL.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("company");
    const slug = query && findCompanySlug(query, companies.map((c) => c.slug));
    const match = slug ? companies.find((c) => c.slug === slug) : undefined;
    setLinked(match);
    setCompany(match);
  }, [companies]);

  /**
   * Shows the company, or none, and keeps ?company= in the URL in step, so
   * the link can be shared. Replaced, not pushed, so Back leaves the page
   * instead of undoing picks.
   */
  function choose(slug?: string) {
    setCompany(slug ? companies.find((c) => c.slug === slug) : undefined);
    const params = new URLSearchParams(window.location.search);
    if (slug) params.set("company", slug);
    else params.delete("company");
    const search = params.size ? `?${params}` : "";
    window.history.replaceState(null, "", `${window.location.pathname}${search}`);
  }

  return (
    // A container, so the stats lay out by the card's width, not the screen's.
    <div className={`@container ${className}`.trim()}>
      <h2 className="font-bold">Show benefits for</h2>
      <CompanySearchForm
        // Remounts so the input shows the linked company's name.
        key={linked?.slug}
        defaultQuery={linked?.name}
        companies={companies}
        compact
        onSelect={({ slug }) => choose(slug)}
        onClear={() => choose()}
        className="mt-2"
      />

      <p className="mt-8 text-sm font-bold text-ink-secondary">
        {company ? "Your cost" : "Program cost"}
      </p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
        <span className="text-5xl font-bold tracking-tight">
          {formatDollars(estimate.employeePays)}
        </span>
        {discounted && (
          <s className="text-xl text-ink-secondary">{formatDollars(program.baseCost)}</s>
        )}
      </p>

      <CostBar
        total={program.baseCost}
        covered={estimate.employerPays}
        className="mt-6"
      />

      {company ? (
        <>
          <ul className="mt-6 grid gap-3 @md:grid-cols-3">
            <li className="grid">
              <BenefitStat
                estimate={estimate.donationMatch}
                value={formatDollars(estimate.donationMatch.amount)}
                label={
                  estimate.donationMatch.amount > 0
                    ? `donation match on your ${formatDollars(estimate.employeeDonation)} donation`
                    : "donation match"
                }
              />
            </li>
            <li className="grid">
              <BenefitStat
                estimate={estimate.volunteerMatch}
                value={formatDollars(estimate.volunteerMatch.amount)}
                label={`volunteer match for ${program.volunteerHours} hours`}
              />
            </li>
            <li className="grid">
              <BenefitStat
                estimate={estimate.volunteerTimeOff}
                value={days(estimate.volunteerTimeOff.amount)}
                label="of PTO saved with volunteer time off"
                note={`You’d use ${days(estimate.ptoDays)} of PTO.`}
              />
            </li>
          </ul>
          <p className="mt-4 text-sm text-ink-secondary">
            Learn more about benefits on {company.name}’s{" "}
            <TextLink href={`/company/${company.slug}`}>company page</TextLink>
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm text-ink-secondary">
          Pick your employer above to see how much they could cover, and how
          much PTO you’d save.
        </p>
      )}
    </div>
  );
}
