import { render, screen, within } from "@testing-library/react";
import { getTopVerifiedCompanies } from "@/lib/companies";
import RankingsPage from "./page";

describe("RankingsPage", () => {
  it("lists every verified company by rank, each linking to its page", () => {
    render(<RankingsPage />);
    const table = screen.getByRole("table", { name: "Verified company rankings" });
    const rows = within(table).getAllByRole("row").slice(1);
    const all = getTopVerifiedCompanies();
    expect(rows).toHaveLength(all.length);
    all.forEach((company, i) => {
      expect(within(rows[i]).getByRole("link", { name: company.name })).toHaveAttribute(
        "href",
        `/company/${company.slug}`,
      );
    });
  });
});
