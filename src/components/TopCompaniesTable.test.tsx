import { render, screen, within } from "@testing-library/react";
import type { Company } from "@/lib/companies";
import { detailText, TopCompaniesTable } from "./TopCompaniesTable";

const acme: Company = {
  slug: "acme",
  name: "Acme",
  verified: "company",
  donationMatch: { status: "program" },
  volunteerMatch: { status: "none" },
  volunteerTimeOff: { status: "unknown" },
};

describe("TopCompaniesTable", () => {
  it("links the name and shows a heart only for offered benefits", () => {
    render(<TopCompaniesTable companies={[acme]} />);
    expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute("href", "/company/acme");
    // Offered without a tier: just the outline, saying so on hover.
    const offered = screen.getByRole("img", { name: "Donation matching: Offered, but details unknown" });
    expect(offered).toHaveAttribute("fill", "none");
    expect(offered.querySelectorAll("path")).toHaveLength(1);
    expect(screen.getByText("Offered, but details unknown")).toHaveAttribute("aria-hidden");
    expect(offered.closest("a")).toHaveAttribute("href", "/company/acme");
    expect(screen.getAllByRole("img", { name: /offered/i })).toHaveLength(1);
    expect(screen.getByText("Volunteer matching not offered")).toHaveClass("sr-only");
    expect(screen.getByText("Volunteer time off not offered")).toHaveClass("sr-only");
  });

  it("numbers each row by rank in a Rank column", () => {
    render(<TopCompaniesTable companies={[acme, { ...acme, slug: "beta", name: "Beta" }]} />);
    expect(screen.getByRole("columnheader", { name: "Rank" })).toHaveTextContent("#");
    const [, first, second] = screen.getAllByRole("row");
    expect(within(first).getAllByRole("cell")[0]).toHaveTextContent("1");
    expect(within(second).getAllByRole("cell")[0]).toHaveTextContent("2");
  });

  it("shows the verified badge by a verified company's name, without a tooltip", () => {
    render(<TopCompaniesTable companies={[acme]} />);
    const badge = screen.getByRole("img", { name: "Verified by company sources" });
    expect(badge.closest("[tabindex]")).toBeNull();
    expect(screen.queryByRole("tooltip", { hidden: true })).not.toBeInTheDocument();
  });

  it("shows no badge for an unverified company", () => {
    render(<TopCompaniesTable companies={[{ ...acme, verified: undefined }]} />);
    expect(screen.queryByRole("img", { name: /verified/i })).not.toBeInTheDocument();
  });

  it.each([
    ["S", "Good"],
    ["M", "Great"],
    ["L", "Best"],
  ] as const)("names donation tier %s as %s", (tier, label) => {
    render(<TopCompaniesTable companies={[{ ...acme, donationMatch: { status: "program", tier } }]} />);
    expect(screen.getByRole("img", { name: `Donation matching offered, ${label}` })).toBeInTheDocument();
  });

  it("tiers volunteer time off and shows its days on hover", () => {
    render(
      <TopCompaniesTable
        companies={[{ ...acme, volunteerTimeOff: { status: "program", paidTime: "2.5", tier: "M" } }]}
      />,
    );
    expect(
      screen.getByRole("img", { name: "Volunteer time off offered, Great, 2.5 days" }),
    ).toBeInTheDocument();
    expect(screen.getByText("2.5 days")).toHaveAttribute("aria-hidden");
  });

  it("tiers volunteer matching too", () => {
    render(<TopCompaniesTable companies={[{ ...acme, volunteerMatch: { status: "program", tier: "M" } }]} />);
    expect(screen.getByRole("img", { name: "Volunteer matching offered, Great" })).toBeInTheDocument();
  });

  it("shows the annual max on hover and names it for screen readers", () => {
    render(
      <TopCompaniesTable
        companies={[{ ...acme, donationMatch: { status: "program", tier: "L", annualMax: "$20,000" } }]}
      />,
    );
    const heart = screen.getByRole("img", {
      name: "Donation matching offered, Best, $20,000 annual max",
    });
    expect(heart.closest("a")).toHaveAttribute("href", "/company/acme");
    expect(heart.closest("a")).toHaveAttribute("tabindex", "-1");
    expect(screen.getByText("$20,000 annual max")).toHaveAttribute("aria-hidden");
  });

  it("shows the volunteer match's grant per hour on hover", () => {
    render(
      <TopCompaniesTable
        companies={[
          { ...acme, volunteerMatch: { status: "program", grantPerHour: "$25.00", annualMax: "$5,000" } },
        ]}
      />,
    );
    expect(
      screen.getByRole("img", { name: "Volunteer matching offered, $25.00 per hour" }),
    ).toBeInTheDocument();
    expect(screen.getByText("$25.00 per hour")).toBeInTheDocument();
    expect(screen.queryByText(/annual max/)).not.toBeInTheDocument();
  });
});

describe("detailText", () => {
  it.each([
    ["$10,000", "$10,000 annual max"],
    ["$10,000 (combined with donation match)", "$10,000 annual max (combined with donation match)"],
    ["No upper limit stated", "No upper limit stated"],
  ])("annual max %j reads %j", (value, text) => {
    expect(detailText(value, "annual max")).toBe(text);
  });

  it("leaves a value that already says its rate", () => {
    expect(detailText("$200 per 24 hrs", "per hour")).toBe("$200 per 24 hrs");
  });
});
