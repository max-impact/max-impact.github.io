import type { Metadata } from "next";
import Link from "next/link";
import { BrandTitle } from "@/components/BrandTitle";
import { Card } from "@/components/Card";
import { PageColumn } from "@/components/PageColumn";
import { formatDollars } from "@/lib/dollars";
import { getPrograms } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Programs | Max your impact",
  description:
    "Skilled volunteering programs your employer could help pay for through donation matching, volunteer matching and volunteer time off.",
};

export default function ProgramsPage() {
  return (
    <PageColumn>
      <BrandTitle as="p" />
      <h1 className="mt-10 text-3xl font-bold italic tracking-tight">Programs</h1>
      <p className="mt-2 leading-relaxed text-ink-secondary">
        Volunteering programs your employer could help pay for. Pick one to see
        how much your company’s benefits would cover.
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        {getPrograms().map((program) => (
          <li key={program.slug}>
            <Link
              href={`/programs/${program.slug}/`}
              className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Card size="md" className="transition-colors group-hover:bg-accent-tint">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-xl font-bold">{program.name}</h2>
                  <span className="text-sm text-ink-secondary">
                    {formatDollars(program.baseCost)}
                  </span>
                </div>
                <p className="mt-1">{program.intro}</p>
                <p className="mt-1 text-sm text-ink-secondary">{program.summary}</p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </PageColumn>
  );
}
