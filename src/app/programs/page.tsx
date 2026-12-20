import type { Metadata } from "next";
import { PageColumn } from "@/components/PageColumn";
import { ProgramCard } from "@/components/ProgramCard";
import { getPrograms } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Programs | Max your impact",
  description:
    "Skilled volunteering programs your employer could help pay for through donation matching, volunteer matching and volunteer time off.",
};

export default function ProgramsPage() {
  return (
    <PageColumn>
      <h1 className="text-3xl font-bold italic tracking-tight">Programs</h1>
      <p className="mt-2 leading-relaxed text-ink-secondary">
        Volunteering programs your employer could help pay for. Pick one to see
        how much your company’s benefits would cover.
      </p>
      <ul className="mt-6 flex flex-col gap-6">
        {getPrograms().map((program) => (
          <li key={program.slug}>
            <ProgramCard program={program} />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-ink-secondary">More coming soon!</p>
    </PageColumn>
  );
}
