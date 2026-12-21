import { render, screen, within } from "@testing-library/react";
import { getTopCompanies } from "@/lib/companies";
import Home from "./page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("Home", () => {
  it("shows the headline and description", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: /max your impact/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/matches donations, matches volunteer hours/i),
    ).toBeInTheDocument();
  });

  it("has a company search input and a benefits button", () => {
    render(<Home />);
    expect(
      screen.getByPlaceholderText("Search for a company"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Check my benefits" }),
    ).toBeInTheDocument();
  });

  it("explains the hearts above the top companies", () => {
    render(<Home />);
    const key = screen.getByRole("list", { name: "Heart key" });
    const table = screen.getByRole("table", { name: "Top companies" });
    expect(key.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("lists the top companies by rank, each linking to its page", () => {
    render(<Home />);
    const table = screen.getByRole("table", { name: "Top companies" });
    const card = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(card).not.toContainElement(table);
    const rows = within(table).getAllByRole("row").slice(1);
    const top = getTopCompanies(10);
    expect(rows).toHaveLength(top.length);
    top.forEach((company, i) => {
      expect(within(rows[i]).getByRole("link", { name: company.name })).toHaveAttribute(
        "href",
        `/company/${company.slug}`,
      );
      // A verified badge for verified companies only, then a heart per offered benefit.
      const badge = within(rows[i]).queryByRole("img", { name: /^Verified by/ });
      if (company.verified) expect(badge).toBeInTheDocument();
      else expect(badge).not.toBeInTheDocument();
      const offered = [company.donationMatch, company.volunteerMatch, company.volunteerTimeOff].filter(
        (benefit) => benefit.status === "program",
      );
      expect(within(rows[i]).queryAllByRole("img", { name: / offered/i })).toHaveLength(offered.length);
    });
  });

  it("links to the full rankings after the top companies", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /see all/i })).toHaveAttribute(
      "href",
      "/rankings",
    );
  });

  it("features a program below the top companies", () => {
    render(<Home />);
    const table = screen.getByRole("table", { name: "Top companies" });
    const featured = screen.getByRole("region", { name: "Featured programs" });
    expect(
      table.compareDocumentPosition(featured) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(within(featured).getByRole("link")).toHaveAttribute("href", "/programs/wake");
  });
});
