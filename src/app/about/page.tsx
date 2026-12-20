import type { Metadata } from "next";
import { PageColumn } from "@/components/PageColumn";
import { Stat } from "@/components/Stat";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = {
  title: "About | Max your impact",
  description:
    "Why Max exists: to make it easy to find out whether your employer matches donations, matches volunteer hours or gives paid time off to volunteer.",
};

const STATS = [
  { value: "3 in 4", label: "Americans support charitable causes" },
  { value: "1 in 5", label: "employees, on average, use their match" },
  { value: "$4-7B", label: "matching funds are estimated to go unclaimed each year" },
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
    label: "Double the Donation 2026",
    href: "https://doublethedonation.com/tips/matching-grant-resources/matching-gift-statistics/",
  },
  {
    label: "Gallup 2026",
    href: "https://news.gallup.com/poll/701204/volunteerism-recovered-pandemic-low"
  }
];

export default function AboutPage() {
  return (
    <PageColumn>

      <h1 className="text-3xl font-bold italic tracking-tight">The majority of Americans give each year. So why do so few use company matching?</h1>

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
          close to 10% of their cash giving goes to matching what their employees
          donate. The majority of Americans will donate and/or volunteer this year, 
          and almost every large company offers a match, yet on average
          only about 1 in 5 employees use their match. This leaves billions of dollars in
          matching funds estimated to go unclaimed each year.
        </p>
        <p>
          As a board member of{" "}
          <TextLink href="/programs/wake/">WAKE</TextLink>, I
          saw far too many volunteers and donors unfamiliar about their company&rsquo;s own
          donation and volunteer match benefits. It shouldn&rsquo;t be hard
          to find out what impact programs your company offers, or how to use it.
        </p>
        <p>
          That&rsquo;s why I built Max: to make these programs more transparent and discoverable,
          and help more employees support the causes they care about.
        </p>
        <p><strong>How have you used your impact benefits this year?</strong></p>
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
