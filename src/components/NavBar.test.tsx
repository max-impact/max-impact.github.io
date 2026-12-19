import { render, screen } from "@testing-library/react";
import { NavBar } from "./NavBar";

describe("NavBar", () => {
  it("shows the max logo linking home", () => {
    render(<NavBar />);
    const logo = screen.getByRole("link", { name: /max, home/i });
    expect(logo).toHaveTextContent(/^max$/i);
    expect(logo).toHaveAttribute("href", "/");
  });
});
