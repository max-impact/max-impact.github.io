import { fireEvent, render, screen, within } from "@testing-library/react";
import type { Company } from "@/lib/companies";
import { SortableCompaniesTable } from "./SortableCompaniesTable";

const company = (name: string, annualMax?: string): Company => ({
  slug: name.toLowerCase(),
  name,
  donationMatch: { status: "program", ...(annualMax && { annualMax }) },
  volunteerMatch: { status: "none" },
  volunteerTimeOff: { status: "none" },
});

// Given best first.
const companies = [company("Alpha", "$1,000"), company("Beta"), company("Gamma", "$10,000")];

function rows() {
  return screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => [within(row).getAllByRole("cell")[0].textContent, within(row).getByRole("rowheader").textContent]);
}

describe("SortableCompaniesTable", () => {
  it("starts in rank order, sorted by rank", () => {
    render(<SortableCompaniesTable companies={companies} />);
    expect(screen.getByRole("columnheader", { name: "Rank" })).toHaveAttribute("aria-sort", "ascending");
    expect(rows()).toEqual([["1", "Alpha"], ["2", "Beta"], ["3", "Gamma"]]);
  });

  it("sorts by donation match's annual max, biggest first, then flips, keeping each rank", () => {
    render(<SortableCompaniesTable companies={companies} />);
    const button = screen.getByRole("button", { name: /donation match/i });

    fireEvent.click(button);
    expect(screen.getByRole("columnheader", { name: /donation match/i })).toHaveAttribute("aria-sort", "descending");
    expect(screen.getByRole("columnheader", { name: "Rank" })).toHaveAttribute("aria-sort", "none");
    expect(rows()).toEqual([["3", "Gamma"], ["1", "Alpha"], ["2", "Beta"]]);

    fireEvent.click(button);
    expect(rows()).toEqual([["1", "Alpha"], ["3", "Gamma"], ["2", "Beta"]]);
  });

  it("goes back to rank order from the rank heading", () => {
    render(<SortableCompaniesTable companies={companies} />);
    fireEvent.click(screen.getByRole("button", { name: /donation match/i }));
    fireEvent.click(screen.getByRole("button", { name: "Rank" }));
    expect(rows()).toEqual([["1", "Alpha"], ["2", "Beta"], ["3", "Gamma"]]);
  });
});
