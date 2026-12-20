import { getFaqPage, getFaqPages, questionId } from "./faq";

describe("FAQ pages", () => {
  it("live at /faq/<section>/<topic>", () => {
    expect(getFaqPages().map((page) => page.href)).toEqual([
      "/faq/benefits/employee",
      "/faq/benefits/employer",
      "/faq/max/company",
    ]);
    expect(getFaqPage("max", "company")?.title).toBe("How Max finds company data");
    expect(getFaqPage("max", "employee")).toBeUndefined();
  });

  it("ask each question once across all pages, so no two pages compete for it", () => {
    const ids = getFaqPages().flatMap((page) => page.faqs.map((faq) => questionId(faq.question)));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
