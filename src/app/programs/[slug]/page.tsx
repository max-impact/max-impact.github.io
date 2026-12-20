import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { ProgramPromo } from "@/components/ProgramPromo";
import {
  ProgramCostCalculator,
  type CalculatorCompany,
} from "@/components/ProgramCostCalculator";
import { Slideshow } from "@/components/Slideshow";
import { SplitPage } from "@/components/SplitPage";
import { getCompanies } from "@/lib/companies";
import { getProgram, getProgramSlugs } from "@/lib/programs";

type ProgramPageProps = { params: Promise<{ slug: string }> };

// Every program page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProgramSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const program = getProgram((await params).slug);
  if (!program) return {};
  return {
    title: `${program.name}: what your employer could cover | Max your impact`,
    description: `See how much of ${program.name}'s skilled volunteering program your employer could cover with donation matching, volunteer matching and volunteer time off.`,
  };
}

/** Just the benefits the calculator reads, so notes and sources stay off the page. */
function calculatorCompanies(): CalculatorCompany[] {
  return getCompanies().map(
    ({ slug, name, donationMatch, volunteerMatch, volunteerTimeOff }) => ({
      slug,
      name,
      donationMatch: {
        status: donationMatch.status,
        ratio: donationMatch.ratio,
        annualMax: donationMatch.annualMax,
      },
      volunteerMatch: {
        status: volunteerMatch.status,
        grantPerHour: volunteerMatch.grantPerHour,
        annualMax: volunteerMatch.annualMax,
      },
      volunteerTimeOff: {
        status: volunteerTimeOff.status,
        paidTime: volunteerTimeOff.paidTime,
      },
    }),
  );
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const program = getProgram((await params).slug);
  if (!program) notFound();

  return (
    <SplitPage
      header={
        <>
          <p className="text-sm font-bold text-accent">Featured program</p>
          <h1 className="mt-1 text-4xl font-bold italic tracking-tight sm:text-5xl">
            {program.name}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-secondary">
            {program.intro}
          </p>
          {/* In the header so phones show it before the cost card. */}
          <Slideshow
            label={`Photos from ${program.name}`}
            slides={program.photos}
            className="mt-8"
          />
        </>
      }
      panel={
        <>
          <ProgramCostCalculator program={program} companies={calculatorCompanies()} />
          <ButtonLink
            href={program.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full text-center"
          >
            Apply now
          </ButtonLink>
        </>
      }
    >
      <ProgramPromo program={program} />
    </SplitPage>
  );
}
