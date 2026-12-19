import { render, screen } from "@testing-library/react";
import { VerifiedBadge } from "./VerifiedBadge";

describe("VerifiedBadge", () => {
  it.each([
    ["company", "Company verified"],
    ["employee", "Employee verified"],
    ["both", "Company and employee verified"],
  ] as const)("%s: is labeled and has a tooltip saying %s", (verified, label) => {
    render(<VerifiedBadge verified={verified} />);
    expect(screen.getByRole("img", { name: label })).toBeInTheDocument();
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent(label);
  });
});
