import { render, screen } from "@testing-library/react";
import { BenefitCard } from "./BenefitCard";

const details = [
  { label: "Match ratio", value: "1:1" },
  { label: "Annual max", value: undefined },
];

describe("BenefitCard", () => {
  it("shows a filled heart labeled offered and only the details that have values", () => {
    render(<BenefitCard title="Donation matching" status="program" details={details} />);
    expect(screen.getByRole("heading", { name: "Donation matching" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "offered" })).toBeInTheDocument();
    expect(screen.getByText("Match ratio")).toBeInTheDocument();
    expect(screen.getByText("1:1")).toBeInTheDocument();
    expect(screen.queryByText("Annual max")).toBeNull();
  });

  it.each([
    ["S", "offered, relatively low", true, "Nice"],
    ["M", "offered, pretty good", true, "Pretty good"],
    ["L", "offered, top tier", false, "Really great!"],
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

  it("ignores the tier when the benefit isn't offered", () => {
    render(<BenefitCard title="Donation matching" status="none" tier="L" />);
    expect(screen.getByRole("img", { name: "not found" })).toBeInTheDocument();
  });

  it.each([
    ["none", "not found", /didn’t find this benefit/],
    ["unknown", "unconfirmed", /couldn’t confirm/],
  ] as const)("%s: shows a heart labeled %s with a note and no details", (status, label, note) => {
    render(<BenefitCard title="Donation matching" status={status} details={details} />);
    expect(screen.getByRole("img", { name: label })).toBeInTheDocument();
    expect(screen.getByText(note)).toBeInTheDocument();
    expect(screen.queryByText("1:1")).toBeNull();
  });

  it("shows notes under the details, keeping line breaks, when the benefit is offered", () => {
    const notes = "\"Matched dollar for dollar.\"\nhttps://example.com/giving";
    render(<BenefitCard title="Donation matching" status="program" details={details} notes={notes} />);
    const paragraph = screen.getByText(/Matched dollar for dollar/);
    expect(paragraph.textContent).toBe(notes);
    expect(paragraph).toHaveClass("whitespace-pre-line");
  });

  it.each(["none", "unknown"] as const)("hides notes when the benefit is %s", (status) => {
    render(<BenefitCard title="Donation matching" status={status} notes="Some note" />);
    expect(screen.queryByText("Some note")).toBeNull();
  });

  it("shows no notes paragraph when there are none", () => {
    const { container } = render(<BenefitCard title="Donation matching" status="program" />);
    expect(container.querySelector(".whitespace-pre-line")).toBeNull();
  });
});
