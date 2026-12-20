import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageColumn } from "@/components/PageColumn";
import { FAQS, faqJsonLd } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ | Max your impact",
  description:
    "What employee donation matching, volunteer matching and volunteer time off are, how to find out if your company offers them, and how Max ranks companies.",
};

export default function FaqPage() {
  return (
    <PageColumn>
      <JsonLd data={faqJsonLd(FAQS)} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq/" },
        ]}
      />
      <h1 className="mt-3 text-3xl font-bold italic tracking-tight">
        Questions and answers
      </h1>

      <div className="mt-6 flex flex-col gap-8">
        {FAQS.map(({ question, answer }) => (
          <section key={question}>
            <h2 className="text-xl font-bold">{question}</h2>
            <p className="mt-2 leading-relaxed">{answer}</p>
          </section>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <ButtonLink href="/" variant="tertiary">
          Look up your company →
        </ButtonLink>
      </div>
    </PageColumn>
  );
}
