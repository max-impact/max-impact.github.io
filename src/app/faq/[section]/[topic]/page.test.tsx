import { render, screen, within } from "@testing-library/react";
import { getFaqPages, questionId } from "@/lib/faq";
import FaqTopicPage, { generateStaticParams } from "./page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const params = (section: string, topic: string) => ({
  params: Promise.resolve({ section, topic }),
});

type JsonLdQuestion = { name: string; acceptedAnswer: { text: string } };

/** The page's structured data of the given @type, parsed. */
function renderedJsonLd(container: HTMLElement, type: string) {
  const scripts = container.querySelectorAll('script[type="application/ld+json"]');
  return Array.from(scripts, (script) => JSON.parse(script.textContent ?? "")).find(
    (data) => data["@type"] === type,
  ) as { mainEntity: JsonLdQuestion[] };
}

describe("FaqTopicPage", () => {
  it("builds the employee, employer and company data pages", () => {
    expect(generateStaticParams()).toEqual([
      { section: "benefits", topic: "employee" },
      { section: "benefits", topic: "employer" },
      { section: "max", topic: "company" },
    ]);
  });

  describe.each(getFaqPages().map((page) => [page.href, page] as const))("%s", (_, page) => {
    it("shows every question and answer from its FAQPage structured data", async () => {
      const { container } = render(await FaqTopicPage(params(page.section, page.slug)));
      const { mainEntity } = renderedJsonLd(container, "FAQPage");
      expect(mainEntity).toHaveLength(page.faqs.length);
      for (const { name, acceptedAnswer } of mainEntity) {
        const heading = screen.getByRole("heading", { level: 2, name });
        expect(heading.closest("section")).toHaveAttribute("id", questionId(name));
        expect(screen.getByText(acceptedAnswer.text, { selector: "p" })).toBeInTheDocument();
      }
    });

    it("has a breadcrumb trail from home through the FAQ", async () => {
      render(await FaqTopicPage(params(page.section, page.slug)));
      const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
      expect(within(trail).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
      expect(within(trail).getByRole("link", { name: "FAQ" })).toHaveAttribute("href", "/faq");
      expect(within(trail).getByText(page.crumb)).toHaveAttribute("aria-current", "page");
    });

    it("ends with a link to look up your company", async () => {
      render(await FaqTopicPage(params(page.section, page.slug)));
      expect(screen.getByRole("link", { name: "Look up your company →" })).toHaveAttribute(
        "href",
        "/",
      );
    });
  });

  it("is a 404 for an unknown topic", async () => {
    await expect(FaqTopicPage(params("benefits", "nope"))).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
