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
    ["none", "not found", /didn’t find this benefit/],
    ["unknown", "unconfirmed", /couldn’t confirm/],
  ] as const)("%s: shows a heart labeled %s with a note and no details", (status, label, note) => {
    render(<BenefitCard title="Donation matching" status={status} details={details} />);
    expect(screen.getByRole("img", { name: label })).toBeInTheDocument();
    expect(screen.getByText(note)).toBeInTheDocument();
    expect(screen.queryByText("1:1")).toBeNull();
  });
});
