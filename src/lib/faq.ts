export type Faq = { question: string; answer: string };

/**
 * The FAQ page's questions, in order. Answers are plain text: the page shows
 * them and the FAQPage structured data repeats them word for word.
 */
export const FAQS: readonly Faq[] = [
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
    question: "Does my company have donation matching?",
    answer:
      "Look up your company on Max to see whether it matches donations, matches volunteer hours and offers volunteer time off. Most large companies match donations: 94% of the companies in CECP's Giving in Numbers 2026 offer a match. If your company isn't listed yet, ask HR or check your benefits portal.",
  },
  {
    question: "How do I get my donation matched?",
    answer:
      "Give to an eligible nonprofit, then ask for the match through your company's giving portal or HR team, usually with your receipt. Check the deadline, since many programs only accept requests for a limited time after you give. It's worth the few minutes: according to CECP's Giving in Numbers 2026, only 21% of employees, on average, use their match.",
  },
  {
    question: "How does Max rank companies?",
    answer:
      "Max gives each company a heart for each of its three benefits: donation matching, volunteer matching and volunteer time off. A heart is full for a top tier benefit, two-thirds full for a pretty good one, a third full for a relatively low one, and empty when the company doesn't offer it or we don't know. The three benefits count equally, and companies with fuller hearts rank higher.",
  },
  {
    question: "What does verified mean?",
    answer:
      "A verified company's benefits have been confirmed by the company, by an employee, or by both. Companies we haven't confirmed yet are marked not yet verified.",
  },
];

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
