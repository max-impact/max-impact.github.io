import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageColumn } from "@/components/PageColumn";
import { faqJsonLd, getFaqPage, getFaqPages, questionId } from "@/lib/faq";

type FaqTopicPageProps = { params: Promise<{ section: string; topic: string }> };

// Every FAQ page is built ahead of time; any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getFaqPages().map(({ section, slug }) => ({ section, topic: slug }));
}

export async function generateMetadata({ params }: FaqTopicPageProps): Promise<Metadata> {
  const { section, topic } = await params;
  const page = getFaqPage(section, topic);
  if (!page) return {};
  return { title: `${page.title} | Max your impact`, description: page.description };
}

export default async function FaqTopicPage({ params }: FaqTopicPageProps) {
  const { section, topic } = await params;
  const page = getFaqPage(section, topic);
  if (!page) notFound();

  return (
    <PageColumn>
      <JsonLd data={faqJsonLd(page.faqs)} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
          { name: page.crumb, href: page.href },
        ]}
      />
      <h1 className="mt-3 text-3xl font-bold italic tracking-tight">{page.title}</h1>
      <p className="mt-2 leading-relaxed text-ink-secondary">{page.description}</p>

      <div className="mt-8 flex flex-col gap-8">
        {page.faqs.map(({ question, answer }) => (
          <section key={question} id={questionId(question)}>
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
