import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { daysText, type Company } from "@/lib/companies";
import { HeartIcon } from "./HeartIcon";
import { TIER_DISPLAY } from "./tierDisplay";
import { Tooltip } from "./Tooltip";
import { VerifiedBadge } from "./VerifiedBadge";

type BenefitKey = "donationMatch" | "volunteerMatch" | "volunteerTimeOff";

type BenefitColumn = {
  key: BenefitKey;
  heading: string;
  name: string;
  /**
   * The detail shown when hovering an offered benefit's heart, value first:
   * "$10,000 annual max". Undefined when there's none on record.
   */
  hover: (company: Company) => string | undefined;
};

const BENEFITS: BenefitColumn[] = [
  {
    key: "donationMatch",
    heading: "Donation match",
    name: "Donation matching",
    hover: ({ donationMatch: { annualMax } }) => annualMax && detailText(annualMax, "annual max"),
  },
  {
    key: "volunteerMatch",
    heading: "Volunteer match",
    name: "Volunteer matching",
    hover: ({ volunteerMatch: { grantPerHour } }) => grantPerHour && detailText(grantPerHour, "per hour"),
  },
  {
    key: "volunteerTimeOff",
    heading: "Volunteer Time Off",
    name: "Volunteer time off",
    hover: ({ volunteerTimeOff: { paidTime } }) => paidTime && daysText(paidTime),
  },
];

/**
 * The label after the value's amount: "$10,000 annual max", or "$10,000
 * annual max (combined with donation match)" when a note follows it. Values
 * that aren't just an amount ("$200 per 24 hrs", "No upper limit stated")
 * already say what they are, so they stay as written.
 */
export function detailText(value: string, label: string): string {
  const match = value.match(/^(\$[\d,.]+)( \(.*\))?$/);
  return match ? `${match[1]} ${label}${match[2] ?? ""}` : value;
}

type Benefit = Company[BenefitKey];

type BenefitHeartProps = {
  benefit: Benefit;
  name: string;
  href: string;
  /** Shown on hover, e.g. "$10,000 annual max". */
  detail?: string;
};

/**
 * Filled when offered: a third, two-thirds or all of the way by tier, fully
 * without one. Outline for anything else (not found or unconfirmed). With a
 * detail, hovering shows it; the heart then sits above the row's link, so it
 * links to the company's page too (out of the tab order: the row's link is
 * the one to tab to).
 */
function BenefitHeart({ benefit, name, href, detail }: BenefitHeartProps) {
  const offered = benefit.status === "program";
  const tier = offered && "tier" in benefit && benefit.tier ? TIER_DISPLAY[benefit.tier] : undefined;
  const label = [
    `${name} ${offered ? "offered" : "not offered"}`,
    tier?.label,
    detail,
  ]
    .filter(Boolean)
    .join(", ");
  const heart = (
    <HeartIcon
      variant={offered ? "filled" : "outline"}
      fill={tier?.fill}
      label={label}
      className="mx-auto h-5 w-auto"
    />
  );
  if (!detail) return heart;
  return (
    <Link href={href} tabIndex={-1} className="flex justify-center">
      <Tooltip text={detail} className="z-10">
        {heart}
      </Tooltip>
    </Link>
  );
}

type TopCompaniesTableProps = ComponentPropsWithoutRef<"table"> & {
  companies: Company[];
  /** Visible title. Without one, name the table another way (aria-labelledby). */
  caption?: string;
};

/**
 * Companies in the given order with a heart per benefit, filled by how the
 * benefit compares where it has a tier, and a verified badge by the name of
 * verified companies (unverified ones get none). Each row is one link to the
 * company's page: the name's link is stretched over the row.
 */
export function TopCompaniesTable({
  companies,
  caption,
  className = "",
  ...props
}: TopCompaniesTableProps) {
  return (
    <table className={`w-full border-collapse text-left ${className}`.trim()} {...props}>
      {caption && (
        <caption className="mb-3 text-left text-xl font-bold italic tracking-tight">
          {caption}
        </caption>
      )}
      <thead>
        <tr className="border-b-2 border-ink/20 text-xs text-ink-secondary sm:text-sm">
          <th scope="col" className="py-2 pl-2 pr-2 font-semibold sm:pl-3 sm:pr-3">Company</th>
          {BENEFITS.map(({ key, heading }) => (
            <th key={key} scope="col" className="px-1 py-2 text-center font-semibold sm:px-2">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {companies.map((company) => (
          <tr
            key={company.slug}
            className="group relative border-b border-ink/10 transition-colors last:border-b-0 hover:bg-accent-tint hover:cursor-pointer has-[a:focus-visible]:bg-accent-tint has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-accent"
          >
            {/* No wrapping between the name and its badge; the name itself still wraps. */}
            <th scope="row" className="whitespace-nowrap py-2.5 pl-2 pr-2 font-semibold sm:pl-3 sm:pr-3">
              <Link href={`/company/${company.slug}`} className="whitespace-normal underline-offset-4 outline-none after:absolute after:inset-0 after:content-['']">
                {company.name}
              </Link>
              {company.verified && (
                <VerifiedBadge
                  verified={company.verified}
                  size="sm"
                  tooltip={false}
                  className="ml-1 align-[-0.15em]"
                />
              )}
            </th>
            {BENEFITS.map(({ key, name, hover }) => {
              const detail = company[key].status === "program" ? hover(company) : undefined;
              return (
                <td key={key} className="px-1 py-2.5 sm:px-2">
                  <BenefitHeart
                    benefit={company[key]}
                    name={name}
                    href={`/company/${company.slug}`}
                    detail={detail}
                  />
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
