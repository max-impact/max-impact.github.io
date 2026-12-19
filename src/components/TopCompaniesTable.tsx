import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import type { BenefitStatus, Company } from "@/lib/companies";
import { HeartIcon } from "./HeartIcon";

const BENEFITS = [
  { key: "donationMatch", heading: "Donation match", name: "Donation matching" },
  { key: "volunteerMatch", heading: "Volunteer match", name: "Volunteer matching" },
  { key: "volunteerTimeOff", heading: "Volunteer Time Off", name: "Volunteer time off" },
] as const satisfies { key: keyof Company; heading: string; name: string }[];

/** Filled when offered; outline for anything else (not found or unconfirmed). */
function BenefitHeart({ status, name }: { status: BenefitStatus; name: string }) {
  const offered = status === "program";
  return (
    <HeartIcon
      variant={offered ? "filled" : "outline"}
      label={`${name} ${offered ? "offered" : "not offered"}`}
      className="mx-auto h-5 w-auto"
    />
  );
}

type TopCompaniesTableProps = ComponentPropsWithoutRef<"table"> & {
  companies: Company[];
  /** Visible title. Without one, name the table another way (aria-labelledby). */
  caption?: string;
};

/**
 * Companies in the given order with a heart per benefit. Each row is one
 * link to the company's page: the name's link is stretched over the row.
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
            <th scope="row" className="py-2.5 pl-2 pr-2 font-semibold sm:pl-3 sm:pr-3">
              <Link href={`/company/${company.slug}`} className="underline-offset-4 outline-none after:absolute after:inset-0 after:content-['']">
                {company.name}
              </Link>
            </th>
            {BENEFITS.map(({ key, name }) => (
              <td key={key} className="px-1 py-2.5 sm:px-2">
                <BenefitHeart status={company[key].status} name={name} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
