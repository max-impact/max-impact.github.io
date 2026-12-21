import { render, screen, within } from "@testing-library/react";
import { FAQ_SECTIONS, getFaqPages } from "@/lib/faq";
import FaqIndexPage from "./page";

describe("FaqIndexPage", () => {
  it("links to every FAQ page under its section", () => {
    render(<FaqIndexPage />);
    for (const section of FAQ_SECTIONS) {
      const heading = screen.getByRole("heading", { level: 2, name: section.title });
      const list = within(heading.closest("section")!);
      for (const topic of section.topics) {
        const page = getFaqPages().find((p) => p.section === section.slug && p.slug === topic.slug)!;
        expect(list.getByRole("link", { name: new RegExp(topic.title) })).toHaveAttribute(
          "href",
          page.href,
        );
      }
    }
  });

  it("has a breadcrumb trail from home", () => {
    render(<FaqIndexPage />);
    const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(trail).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(trail).getByText("FAQ")).toHaveAttribute("aria-current", "page");
  });

  it("carries no FAQPage structured data, which lives on the topic pages", () => {
    const { container } = render(<FaqIndexPage />);
    const types = Array.from(
      container.querySelectorAll('script[type="application/ld+json"]'),
      (script) => JSON.parse(script.textContent ?? "")["@type"],
    );
    expect(types).toEqual(["BreadcrumbList"]);
  });
});
