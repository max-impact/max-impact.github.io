import { render, screen } from "@testing-library/react";
import { NavBar } from "./NavBar";

describe("NavBar", () => {
  it("leaves the logo to the page title", () => {
    render(<NavBar />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /surprise me/i }),
    ).toBeInTheDocument();
  });
});
