import type { Program } from "@/lib/programs";
import { HeartIcon } from "./HeartIcon";
import { Stat } from "./Stat";
import { ButtonLink } from "./Button";

const sectionTitle = "text-xl font-bold italic tracking-tight";

/** Why a program is worth doing, ending with a link to the organizer's details. */
export function ProgramPromo({ program }: { program: Program }) {
  const { promo } = program;
  return (
    <div className="flex flex-col gap-10">
      <section>
        <h2 className="text-2xl font-bold tracking-tight">{promo.headline}</h2>
        <p className="mt-3 leading-relaxed">{promo.pitch}</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {promo.highlights.map(({ title, text }) => (
            <li key={title} className="flex gap-3">
              <HeartIcon variant="filled" className="mt-1 h-4 w-auto" />
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ul className="grid gap-3 sm:grid-cols-3">
        {promo.stats.map((stat) => (
          <li key={stat.label} className="grid">
            <Stat {...stat} />
          </li>
        ))}
      </ul>

      <section>
        <p className="mt-4">
          <ButtonLink href={program.website} variant="tertiary">
            Learn more on {program.organizer}’s site →
          </ButtonLink>
        </p>
      </section>
    </div>
  );
}
