import { render, screen } from "@testing-library/react";
import { BenefitCard } from "./BenefitCard";

const details = [
  { label: "Match ratio", value: "1:1" },
  { label: "Annual max", value: undefined },
];

describe("BenefitCard", () => {
  it("shows an outline heart, labeled and hovered as offered with details unknown, and only the details that have values", () => {
    render(<BenefitCard title="Donation matching" status="program" details={details} />);
    expect(screen.getByRole("heading", { name: "Donation matching" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Offered, but details unknown" })).toHaveAttribute("fill", "none");
    expect(screen.getByText("Offered, but details unknown")).toHaveAttribute("aria-hidden");
    expect(screen.getByText("Match ratio")).toBeInTheDocument();
    expect(screen.getByText("1:1")).toBeInTheDocument();
    expect(screen.queryByText("Annual max")).toBeNull();
  });

  it.each([
    ["S", "offered, Good", true, "Good"],
    ["M", "offered, Great", true, "Great"],
    ["L", "offered, Best", false, "Best"],
  ] as const)(
    "tier %s: labels the heart %s, fills it by rank and has a tooltip",
    (tier, label, partial, tooltip) => {
      render(<BenefitCard title="Donation matching" status="program" tier={tier} />);
      const heart = screen.getByRole("img", { name: label });
      // A partly filled heart draws a clipped fill path under its outline.
      expect(heart.querySelectorAll("path")).toHaveLength(partial ? 2 : 1);
      expect(screen.getByText(tooltip)).toBeInTheDocument();
    },
  );

  it.each([
    ["none", /didn’t find this benefit/],
    ["unknown", /couldn’t confirm/],
  ] as const)("%s: shows no heart, a note and no details", (status, note) => {
    render(<BenefitCard title="Donation matching" status={status} tier="L" details={details} />);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText(note)).toBeInTheDocument();
    expect(screen.queryByText("1:1")).toBeNull();
  });
});
