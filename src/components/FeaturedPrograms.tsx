import { getFeaturedPrograms } from "@/lib/programs";
import { ProgramCard } from "./ProgramCard";

type FeaturedProgramsProps = {
  /** The company whose benefits each program link should open with. */
  company?: { slug: string; name: string };
  /** The section heading. Defaults to "Featured program(s)". */
  title?: string;
  /** A sentence under the heading. */
  description?: string;
  className?: string;
};

/** A titled section with a promo card for each featured program. */
export function FeaturedPrograms({
  company,
  title,
  description = "How to make the most of your company benefits",
  className = "",
}: FeaturedProgramsProps) {
  const programs = getFeaturedPrograms();
  if (programs.length === 0) return null;
  const heading =
    title ?? (programs.length === 1 ? "Featured program" : "Featured programs");
  return (
    <section aria-labelledby="featured-programs" className={className}>
      <h2
        id="featured-programs"
        className="pl-2 text-xl font-bold italic tracking-tight sm:pl-0"
      >
        {heading}
      </h2>
      <p className="mt-1 pl-2 leading-relaxed text-ink-secondary sm:pl-0">
        {description}
      </p>
      <ul className="mt-3 flex flex-col gap-6">
        {programs.map((program) => (
          <li key={program.slug}>
            <ProgramCard program={program} company={company} />
          </li>
        ))}
      </ul>
    </section>
  );
}
