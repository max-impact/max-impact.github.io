import { render, screen, within } from "@testing-library/react";
import { getTopCompanies } from "@/lib/companies";
import RankingsPage from "./page";

describe("RankingsPage", () => {
  it("has no site title and lists every company by rank, each linking to its page", () => {
    render(<RankingsPage />);
    expect(screen.queryByText("your impact")).toBeNull();
    const table = screen.getByRole("table", { name: "Company rankings" });
    const rows = within(table).getAllByRole("row").slice(1);
    const all = getTopCompanies();
    expect(rows).toHaveLength(all.length);
    all.forEach((company, i) => {
      expect(within(rows[i]).getByRole("link", { name: company.name })).toHaveAttribute(
        "href",
        `/company/${company.slug}`,
      );
    });
  });

  it("explains the hearts above the table", () => {
    render(<RankingsPage />);
    const key = screen.getByRole("list", { name: "Heart key" });
    const table = screen.getByRole("table", { name: "Company rankings" });
    expect(key.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
