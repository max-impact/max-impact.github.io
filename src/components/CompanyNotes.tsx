import type { Company } from "@/lib/companies";
import { Disclosure } from "./Disclosure";
import { TextLink } from "./TextLink";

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
    <Disclosure summary="Full details" className={className}>
      <div className="flex flex-col gap-3 text-sm text-ink-secondary">
        {notes.map((note, i) => (
          <p key={i} className="whitespace-pre-line break-words">
            {note}
          </p>
        ))}
        {sources.length > 0 && (
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {sources.map((url, i) => (
              <TextLink key={url} href={url}>
                {sources.length > 1 ? `Source ${i + 1}` : "Source"}
              </TextLink>
            ))}
          </p>
        )}
      </div>
    </Disclosure>
  );
}
