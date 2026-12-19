import { render, screen, within } from "@testing-library/react";
import { getTopVerifiedCompanies } from "@/lib/companies";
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

  it("lists the top verified companies by rank, each linking to its page", () => {
    render(<Home />);
    const table = screen.getByRole("table", { name: "Top verified companies" });
    const card = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(card).not.toContainElement(table);
    const rows = within(table).getAllByRole("row").slice(1);
    const top = getTopVerifiedCompanies(10);
    expect(rows).toHaveLength(top.length);
    top.forEach((company, i) => {
      expect(within(rows[i]).getByRole("link", { name: company.name })).toHaveAttribute(
        "href",
        `/company/${company.slug}`,
      );
      // A verified badge, then a heart per benefit.
      expect(within(rows[i]).getAllByRole("img")).toHaveLength(4);
      expect(within(rows[i]).getByRole("img", { name: /verified$/ })).toBeInTheDocument();
    });
  });

  it("links to the full rankings after the top companies", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /see all/i })).toHaveAttribute(
      "href",
      "/rankings",
    );
  });
});
