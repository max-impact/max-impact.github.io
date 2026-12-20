import { render, screen } from "@testing-library/react";
import { BrandTitle } from "./BrandTitle";

describe("BrandTitle", () => {
  it("is the page heading, with the max logo linking home", () => {
    render(<BrandTitle />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Max your impact" }),
    ).toBeInTheDocument();
    const logo = screen.getByRole("link", { name: /max, home/i });
    expect(logo).toHaveTextContent(/^max$/i);
    expect(logo).toHaveAttribute("href", "/");
  });
});
