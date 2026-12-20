import { slugify } from "@/lib/companies/slug";

export type Faq = { question: string; answer: string };

/** One FAQ page, e.g. /faq/benefits/employee. */
export type FaqTopic = {
  slug: string;
  /** The page's heading. */
  title: string;
  /** Its short name in breadcrumbs. */
  crumb: string;
  /** One line under the heading, also the page's meta description. */
  description: string;
  faqs: readonly Faq[];
};

/** A group of FAQ pages sharing a URL segment, e.g. /faq/benefits. */
export type FaqSection = { slug: string; title: string; topics: readonly FaqTopic[] };

const CECP = "CECP's Giving in Numbers 2026";

/**
 * Every FAQ page, grouped as on /faq/. Answers are plain text: each page shows
 * them and its FAQPage structured data repeats them word for word.
 */
export const FAQ_SECTIONS: readonly FaqSection[] = [
  {
    slug: "benefits",
    title: "Giving benefits",
    topics: [
      {
        slug: "employee",
        title: "Giving benefits for employees",
        crumb: "Employee benefits",
        description:
          "What donation matching, volunteer matching and volunteer time off are, and how to use them.",
        faqs: [
          {
            question: "What is employee donation matching?",
            answer:
              "Employee donation matching, also called a matching gift program, is when your employer adds its own donation to a charity you give to. With a 1:1 match, a $100 gift from you becomes $200 for the charity. Most programs cap how much they match each year and only match gifts to eligible nonprofits.",
          },
          {
            question: "What is employee volunteer matching?",
            answer:
              "Employee volunteer matching, also called a volunteer grant or dollars for doers, is when your employer donates to a nonprofit you volunteer with, based on the hours you give. For example, a company might give $10 for every hour you volunteer, up to a yearly limit.",
          },
          {
            question: "What is volunteer time off?",
            answer:
              "Volunteer time off, or VTO, is paid time your employer gives you to volunteer, on top of your vacation and sick days. Companies usually offer a set number of hours or days each year.",
          },
          {
            question: "Which charities qualify for a match?",
            answer:
              "It depends on your company's program. Most cover registered nonprofits, such as 501(c)(3) charities in the U.S., and some leave out certain kinds of organizations. Your company's giving portal or HR team can tell you whether a charity qualifies.",
          },
          {
            question: "Can I use more than one of these benefits?",
            answer:
              "Often, yes. You might take volunteer time off to volunteer with a nonprofit, ask for a volunteer grant for those hours, and donate to the same nonprofit with a match. Each program has its own rules, so check whether your company lets you combine them.",
          },
          {
            question: "Does my company have donation matching?",
            answer: `Look up your company on Max to see whether it matches donations, matches volunteer hours and offers volunteer time off. Most large companies match donations: 94% of the companies in ${CECP} offer a match. If your company isn't listed yet, ask HR or check your benefits portal.`,
          },
          {
            question: "How do I get my donation matched?",
            answer: `Give to an eligible nonprofit, then ask for the match through your company's giving portal or HR team, usually with your receipt. Check the deadline, since many programs only accept requests for a limited time after you give. It's worth the few minutes: according to ${CECP}, only 21% of employees, on average, use their match.`,
          },
        ],
      },
      {
        slug: "employer",
        title: "Giving benefits for employers",
        crumb: "Employer benefits",
        description:
          "Why companies offer donation matching, volunteer matching and volunteer time off, and how to get more employees to use them.",
        faqs: [
          {
            question: "Why do companies offer donation matching?",
            answer: `A match lets a company back the causes its employees care about, in the communities where they live and work, instead of only causes the company picks itself. It's also a common benefit: 94% of the companies in ${CECP} offer a match, so employees may expect one.`,
          },
          {
            question: "Why offer volunteer matching and volunteer time off?",
            answer:
              "They let employees give their time as well as their money. Volunteer time off makes room to volunteer during the workweek, and volunteer matching turns those hours into donations to the nonprofits employees support.",
          },
          {
            question: "How do giving benefits affect company culture?",
            answer:
              "They give employees a way to act on what they care about, with their employer behind them. Volunteering together also gives teams time with each other and with their community, away from their day-to-day work.",
          },
          {
            question: "How can a company get more employees to use its giving benefits?",
            answer: `Make them easy to find and easy to use. According to ${CECP}, only 21% of employees, on average, use their match, so most companies have room to grow. Tell people about the benefits when they join and again at year-end giving time, keep requests to a few steps, and share stories of employees using them.`,
          },
          {
            question: "Can employees and job seekers see my company's benefits?",
            answer:
              "Yes, if your company is on Max. Its page shows whether it matches donations, matches volunteer hours and offers volunteer time off, and the rankings compare it with every other company we track.",
          },
        ],
      },
    ],
  },
  {
    slug: "max",
    title: "About Max",
    topics: [
      {
        slug: "company",
        title: "How Max finds company data",
        crumb: "Company data",
        description:
          "Where Max's company data comes from, what verified and unconfirmed mean, and how the hearts and rankings work.",
        faqs: [
          {
            question: "Where does Max's company data come from?",
            answer:
              "Mostly from searching the web. We give a company's own documentation, such as its benefits or giving pages, priority over third-party sources such as news articles. Where a company publishes its benefits, its page on Max links to the source.",
          },
          {
            question: "What does verified mean?",
            answer:
              "A verified company's benefits have been confirmed by the company, by an employee, or by both. Companies we haven't confirmed yet are marked not yet verified.",
          },
          {
            question: "What do not found and unconfirmed mean?",
            answer:
              "Not found means we looked for the benefit and didn't find it. Unconfirmed means we couldn't confirm either way: the company may offer it, but we didn't find enough to say.",
          },
          {
            question: "What do the hearts mean?",
            answer:
              "Each company gets one heart for each of its three benefits: donation matching, volunteer matching and volunteer time off. A filled heart means the company offers it, and how full shows how it compares with other companies: full for top tier, two-thirds for pretty good and a third for relatively low. A benefit we know is offered but haven't compared yet gets a full heart. An empty heart means the benefit wasn't found or is unconfirmed.",
          },
          {
            question: "How does Max rank companies?",
            answer:
              "The three benefits count equally. Each one scores 3 points for top tier, 2 for pretty good, 1 for relatively low or not yet compared, and 0 if it wasn't found or is unconfirmed. Companies are ranked by their total, best first, and companies with the same total are listed by name.",
          },
        ],
      },
    ],
  },
];

/** A topic with where it lives. */
export type FaqPage = FaqTopic & { section: string; href: string };

/** Every FAQ page, in the order /faq/ lists them. */
export function getFaqPages(): FaqPage[] {
  return FAQ_SECTIONS.flatMap((section) =>
    section.topics.map((topic) => ({
      ...topic,
      section: section.slug,
      href: `/faq/${section.slug}/${topic.slug}`,
    })),
  );
}

export function getFaqPage(section: string, topic: string): FaqPage | undefined {
  return getFaqPages().find((page) => page.section === section && page.slug === topic);
}

/** The anchor id for a question on its page. */
export function questionId(question: string): string {
  return slugify(question);
}

/** FAQPage structured data (schema.org) for the given questions. */
export function faqJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
