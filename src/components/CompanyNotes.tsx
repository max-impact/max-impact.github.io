import type { Company } from "@/lib/companies";
import { Disclosure } from "./Disclosure";

type CompanyNotesProps = { company: Company; className?: string };

/**
 * A company's benefit notes in benefit order (donation matching, volunteer
 * matching, volunteer time off), then links to its sources, all under one
 * collapsed "Notes" toggle. Renders nothing when there are neither.
 */
export function CompanyNotes({ company, className = "" }: CompanyNotesProps) {
  const notes = [company.donationMatch, company.volunteerMatch, company.volunteerTimeOff]
    .map((benefit) => benefit.notes)
    .filter((note): note is string => !!note);
  const sources = company.sources ?? [];
  if (notes.length === 0 && sources.length === 0) return null;

  return (
    <Disclosure summary="Notes" className={className}>
      <div className="flex flex-col gap-3 text-sm text-ink-secondary">
        {notes.map((note, i) => (
          <p key={i} className="whitespace-pre-line break-words">
            {note}
          </p>
        ))}
        {sources.length > 0 && (
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {sources.map((url, i) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm font-semibold text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {sources.length > 1 ? `Source ${i + 1}` : "Source"}
              </a>
            ))}
          </p>
        )}
      </div>
    </Disclosure>
  );
}
