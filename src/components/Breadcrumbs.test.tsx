import { render, screen, within } from "@testing-library/react";
import { Breadcrumbs } from "./Breadcrumbs";

const CRUMBS = [
  { name: "Home", href: "/" },
  { name: "FAQ", href: "/faq/" },
];

describe("Breadcrumbs", () => {
  it("links every crumb but the last, which marks the current page", () => {
    render(<Breadcrumbs crumbs={CRUMBS} />);
    const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(trail).getAllByRole("listitem")).toHaveLength(2);
    expect(within(trail).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(trail).queryByRole("link", { name: "FAQ" })).not.toBeInTheDocument();
    expect(within(trail).getByText("FAQ")).toHaveAttribute("aria-current", "page");
  });

  it("emits the same trail as BreadcrumbList structured data with absolute URLs", () => {
    const { container } = render(<Breadcrumbs crumbs={CRUMBS} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script?.textContent ?? "")).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://max-impact.github.io/" },
        { "@type": "ListItem", position: 2, name: "FAQ", item: "https://max-impact.github.io/faq/" },
      ],
    });
  });
});
