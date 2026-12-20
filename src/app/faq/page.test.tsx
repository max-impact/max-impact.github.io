import { render, screen, within } from "@testing-library/react";
import { FAQS } from "@/lib/faq";
import FaqPage from "./page";

type JsonLdQuestion = { name: string; acceptedAnswer: { text: string } };

/** The page's structured data of the given @type, parsed. */
function renderedJsonLd(container: HTMLElement, type: string) {
  const scripts = container.querySelectorAll('script[type="application/ld+json"]');
  return Array.from(scripts, (script) => JSON.parse(script.textContent ?? "")).find(
    (data) => data["@type"] === type,
  ) as { mainEntity: JsonLdQuestion[] };
}

describe("FaqPage", () => {
  it("shows every question and answer from its FAQPage structured data", () => {
    const { container } = render(<FaqPage />);
    const jsonLd = renderedJsonLd(container, "FAQPage");
    expect(jsonLd.mainEntity).toHaveLength(FAQS.length);
    for (const { name, acceptedAnswer } of jsonLd.mainEntity) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
      expect(screen.getByText(acceptedAnswer.text, { selector: "p" })).toBeInTheDocument();
    }
  });

  it("has a breadcrumb trail from home", () => {
    render(<FaqPage />);
    const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(trail).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(trail).getByText("FAQ")).toHaveAttribute("aria-current", "page");
  });

  it("ends with a link to look up your company", () => {
    render(<FaqPage />);
    expect(screen.getByRole("link", { name: "Look up your company →" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
