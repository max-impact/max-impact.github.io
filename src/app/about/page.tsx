import type { Metadata } from "next";
import { BrandTitle } from "@/components/BrandTitle";
import { PageColumn } from "@/components/PageColumn";
import { Stat } from "@/components/Stat";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = {
  title: "About | Max your impact",
  description:
    "Why Max exists: to make it easy to find out whether your employer matches donations, matches volunteer hours or gives paid time off to volunteer.",
};

const STATS = [
  { value: "$2.86B", label: "given to charity by U.S. company match in 2026" },
  { value: "94%", label: "of large companies match employee donations" },
  { value: "21%", label: "of employees, on average, use their match" },
];

const SOURCES = [
  {
    label: "Giving USA 2026",
    href: "https://givingusa.org/giving-usa-charitable-giving-rose-to-617-20-billion-in-2025-surpassing-the-600-billion-mark-for-the-first-time/",
  },
  {
    label: "CECP Giving in Numbers 2026",
    href: "https://www.3blmedia.com/news/new-cecp-research-corporate-employee-engagement-programs-hit-participation-ceiling-return",
  },
  {
    label: "Double the Donation",
    href: "https://doublethedonation.com/tips/matching-grant-resources/matching-gift-statistics/",
  },
];

export default function AboutPage() {
  return (
    <PageColumn>
      <BrandTitle as="p" />
      <h1 className="mt-10 text-3xl font-bold italic tracking-tight">About</h1>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {STATS.map((stat) => (
          <li key={stat.value} className="grid">
            <Stat {...stat} />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-4 leading-relaxed">
        <p>
          Companies give tens of billions of dollars to charity every year, and
          nearly 10% of their cash giving goes to matching what their employees
          donate. Almost every large company offers a match, yet on average
          only about 1 in 5 employees use it, and billions of dollars in
          matching funds are estimated to go unclaimed each year.
        </p>
        <p>
          As a board member of{" "}
          <TextLink href="https://www.wakeinternational.org/">WAKE</TextLink>, I
          saw us constantly educating people about their own company&rsquo;s
          donation and volunteer matching programs. It shouldn&rsquo;t be hard
          to find out what your company offers, or how to use it.
        </p>
        <p>
          That&rsquo;s why I built Max: to bring transparency to these programs
          and help more employees take advantage of their benefits.
        </p>
        <p>How have you used your company&rsquo;s benefits?</p>
        <p className="font-bold">
          &mdash;{" "}
          <TextLink href="https://www.linkedin.com/in/tarinrickett/">Tarin</TextLink>
        </p>
      </div>

      <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-secondary">
        <span>Sources:</span>
        {SOURCES.map((source) => (
          <TextLink key={source.href} href={source.href}>
            {source.label}
          </TextLink>
        ))}
      </p>
    </PageColumn>
  );
}
