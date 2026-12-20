import { render, screen } from "@testing-library/react";
import { NavBar } from "./NavBar";

describe("NavBar", () => {
  it("links to about then rankings, and leaves the logo to the page title", () => {
    render(<NavBar />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual(["about", "rankings"]);
    expect(screen.getByRole("link", { name: "about" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "rankings" })).toHaveAttribute(
      "href",
      "/rankings",
    );
    expect(
      screen.getByRole("button", { name: /surprise me/i }),
    ).toBeInTheDocument();
  });
});
