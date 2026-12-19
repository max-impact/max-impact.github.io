import { render, screen } from "@testing-library/react";
import type { Company } from "@/lib/companies";
import { TopCompaniesTable } from "./TopCompaniesTable";

const acme: Company = {
  slug: "acme",
  name: "Acme",
  verified: "company",
  donationMatch: { status: "program" },
  volunteerMatch: { status: "none" },
  volunteerTimeOff: { status: "unknown" },
};

describe("TopCompaniesTable", () => {
  it("links the name and fills a heart only for offered benefits", () => {
    render(<TopCompaniesTable companies={[acme]} />);
    expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute("href", "/company/acme");
    expect(screen.getByRole("img", { name: "Donation matching offered" })).toHaveAttribute("fill", "currentColor");
    expect(screen.getByRole("img", { name: "Volunteer matching not offered" })).toHaveAttribute("fill", "none");
    expect(screen.getByRole("img", { name: "Volunteer time off not offered" })).toHaveAttribute("fill", "none");
  });
});
