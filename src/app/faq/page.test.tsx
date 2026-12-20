import { render, screen } from "@testing-library/react";
import { FAQS } from "@/lib/faq";
import FaqPage from "./page";

type JsonLdQuestion = { name: string; acceptedAnswer: { text: string } };

function renderedJsonLd(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  return JSON.parse(script?.textContent ?? "null") as {
    "@type": string;
    mainEntity: JsonLdQuestion[];
  };
}

describe("FaqPage", () => {
  it("shows every question and answer from its FAQPage structured data", () => {
    const { container } = render(<FaqPage />);
    const jsonLd = renderedJsonLd(container);
    expect(jsonLd["@type"]).toBe("FAQPage");
    expect(jsonLd.mainEntity).toHaveLength(FAQS.length);
    for (const { name, acceptedAnswer } of jsonLd.mainEntity) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
      expect(screen.getByText(acceptedAnswer.text, { selector: "p" })).toBeInTheDocument();
    }
  });

  it("ends with a link to look up your company", () => {
    render(<FaqPage />);
    expect(screen.getByRole("link", { name: "Look up your company →" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
