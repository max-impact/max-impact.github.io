import Image from "next/image";
import type { Program } from "@/lib/programs";
import { CardLink, CardLinkArrow } from "./CardLink";

type ProgramCardProps = {
  program: Program;
  /** The company whose benefits the program page should open with. */
  company?: { slug: string; name: string };
};

/**
 * A promo for one program: its photo, name and pitch, linking to its page.
 * With a company, the link opens the program's cost calculator for it.
 */
export function ProgramCard({ program, company }: ProgramCardProps) {
  const [photo] = program.photos;
  const href = `/programs/${program.slug}${company ? `?company=${company.slug}` : ""}`;
  return (
    <CardLink href={href} className="flex">
      {photo && (
        <div className="relative w-28 shrink-0 sm:w-40">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 640px) 160px, 112px"
            className="object-cover"
          />
        </div>
      )}
      <div className="min-w-0 p-4 sm:p-5">
        <p className="text-xs font-bold text-accent sm:text-sm">
          {program.category}
        </p>
        <h3 className="mt-0.5 text-lg font-bold italic tracking-tight">
          {program.name}
        </h3>
        <p className="mt-1 line-clamp-3 text-sm leading-snug text-ink-secondary sm:line-clamp-none">
          {program.intro}
        </p>
        <p className="mt-2 text-sm font-bold">
          See what {company ? company.name : "your employer"} could cover{" "}
          <CardLinkArrow />
        </p>
      </div>
    </CardLink>
  );
}
