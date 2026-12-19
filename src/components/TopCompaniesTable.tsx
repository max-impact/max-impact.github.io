import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Company } from "@/lib/companies";
import { daysText } from "@/lib/companies/format";
import type { Sort, SortDirection, SortKey } from "@/lib/companies/sort";
import { HeartIcon } from "./HeartIcon";
import { SortableHeader } from "./SortableHeader";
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
  /**
   * Each company's number in the Rank column. Without it, rows are numbered
   * in order: 1, 2, 3.
   */
  ranks?: Record<string, number>;
  /** The current order. With onSort, the rank and benefit headings sort the table. */
  sort?: Sort;
  onSort?: (key: SortKey) => void;
};

/**
 * Companies in the given order, numbered by rank, with a heart per benefit, filled by how the
 * benefit compares where it has a tier, and a verified badge by the name of
 * verified companies (unverified ones get none). Each row is one link to the
 * company's page: the name's link is stretched over the row.
 *
 * On phones the table reaches into the page's side margin by the rows' own
 * inset, so the text still lines up with what's above it and the name gets
 * the room.
 */
export function TopCompaniesTable({
  companies,
  caption,
  ranks,
  sort,
  onSort,
  className = "",
  ...props
}: TopCompaniesTableProps) {
  const sortProps = (key: SortKey) =>
    onSort && { direction: sort?.key === key ? sort.direction : undefined, onSort: () => onSort(key) };
  return (
    <table
      className={`-mx-2 w-[calc(100%+--spacing(4))] border-collapse text-left sm:mx-0 sm:w-full ${className}`.trim()}
      {...props}
    >
      {caption && (
        <caption className="mb-3 pl-2 text-left text-xl font-bold italic tracking-tight sm:pl-0">
          {caption}
        </caption>
      )}
      <thead>
        <tr className="border-b-2 border-ink/20 text-xs text-ink-secondary sm:text-sm">
          <ColumnHeader label="Rank" sortProps={sortProps("rank")} className="py-2 pl-2 font-semibold sm:pl-3">
            #
          </ColumnHeader>
          <th scope="col" className="py-2 pl-2 pr-2 font-semibold sm:pl-3 sm:pr-3">Company</th>
          {BENEFITS.map(({ key, heading }) => (
            <ColumnHeader key={key} sortProps={sortProps(key)} className="px-1 py-2 text-center font-semibold sm:px-2">
              {heading}
            </ColumnHeader>
          ))}
        </tr>
      </thead>
      <tbody>
        {companies.map((company, i) => (
          <tr
            key={company.slug}
            className="group relative border-b border-ink/10 transition-colors last:border-b-0 hover:bg-accent-tint hover:cursor-pointer has-[a:focus-visible]:bg-accent-tint has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-accent"
          >
            <td className="py-2.5 pl-2 text-sm tabular-nums text-ink-secondary sm:pl-3">{ranks?.[company.slug] ?? i + 1}</td>
            {/* No wrapping between the name and its badge; the name itself still wraps,
                mid-word only if one word is too long for a phone ("AllianceBernstein").
                The minimum width keeps ordinary names from being split. */}
            <th scope="row" className="min-w-28 whitespace-nowrap py-2.5 pl-2 pr-2 font-semibold sm:pl-3 sm:pr-3">
              <Link href={`/company/${company.slug}`} className="whitespace-normal wrap-anywhere underline-offset-4 outline-none after:absolute after:inset-0 after:content-['']">
                {company.name}
              </Link>
              {/* A word joiner, so the badge can't wrap away from the last word. */}
              {company.verified && "\u2060"}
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

type ColumnHeaderProps = {
  children: ReactNode;
  className: string;
  /** The accessible name, when the visible heading isn't one ("#"). */
  label?: string;
  /** Given when the table can be sorted by this column. */
  sortProps?: { direction?: SortDirection; onSort: () => void };
};

/** A plain column heading, or a sorting one when the table is sortable. */
function ColumnHeader({ children, className, label, sortProps }: ColumnHeaderProps) {
  if (sortProps) {
    return (
      <SortableHeader {...sortProps} label={label} className={className}>
        {children}
      </SortableHeader>
    );
  }
  return (
    <th scope="col" aria-label={label} className={className}>
      {children}
    </th>
  );
}
