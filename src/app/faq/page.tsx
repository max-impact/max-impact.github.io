import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CardLink, CardLinkArrow } from "@/components/CardLink";
import { PageColumn } from "@/components/PageColumn";
import { FAQ_SECTIONS, getFaqPages } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ | Max your impact",
  description:
    "Answers about donation matching, volunteer matching and volunteer time off, for employees and employers, and how Max finds and ranks company data.",
};

export default function FaqIndexPage() {
  const pages = getFaqPages();
  return (
    <PageColumn>
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <h1 className="mt-3 text-3xl font-bold italic tracking-tight">
        Questions and answers
      </h1>

      {FAQ_SECTIONS.map((section) => (
        <section key={section.slug} className="mt-8">
          <h2 className="text-xl font-bold">{section.title}</h2>
          <ul className="mt-3 flex flex-col gap-4">
            {pages
              .filter((page) => page.section === section.slug)
              .map((page) => (
                <li key={page.href}>
                  <CardLink href={page.href} className="p-4 sm:p-5">
                    <h3 className="text-lg font-bold italic tracking-tight">{page.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-ink-secondary">
                      {page.description}
                    </p>
                    <p className="mt-2 text-sm font-bold">
                      {page.faqs.length} answers <CardLinkArrow />
                    </p>
                  </CardLink>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </PageColumn>
  );
}
