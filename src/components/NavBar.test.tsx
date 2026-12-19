import { render, screen } from "@testing-library/react";
import { NavBar } from "./NavBar";

describe("NavBar", () => {
  it("links to the rankings and leaves the logo to the page title", () => {
    render(<NavBar />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "rankings" })).toHaveAttribute(
      "href",
      "/rankings",
    );
    expect(
      screen.getByRole("button", { name: /surprise me/i }),
    ).toBeInTheDocument();
  });
});
