import { render, screen } from "@testing-library/react";
import { VerifiedBadge } from "./VerifiedBadge";

describe("VerifiedBadge", () => {
  it.each([
    ["company", "Verified by company sources"],
    ["employee", "Verified by employee"],
    ["both", "Verified by company and employee"],
  ] as const)("%s: is labeled and has a tooltip saying %s", (verified, label) => {
    render(<VerifiedBadge verified={verified} />);
    expect(screen.getByRole("img", { name: label })).toBeInTheDocument();
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent(label);
  });

  it("says not yet verified when the company isn't verified", () => {
    render(<VerifiedBadge />);
    expect(screen.getByRole("img", { name: "Not yet verified" })).toBeInTheDocument();
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent("Not yet verified");
  });

  it("can go without its tooltip, leaving the tab order too", () => {
    const { container } = render(<VerifiedBadge verified="company" tooltip={false} />);
    expect(screen.getByRole("img", { name: "Verified by company sources" })).toBeInTheDocument();
    expect(screen.queryByRole("tooltip", { hidden: true })).not.toBeInTheDocument();
    expect(container.firstChild).not.toHaveAttribute("tabindex");
  });
});
