import { render, screen } from "@testing-library/react";
import { NavBar } from "./NavBar";

vi.mock("next/navigation", () => ({ usePathname: () => "/about/" }));

describe("NavBar", () => {
  it("starts with the logo linking home, then about, rankings and programs", () => {
    render(<NavBar />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual([
      "Max",
      "about",
      "rankings",
      "programs",
    ]);
    expect(screen.getByRole("link", { name: "max, home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "programs" })).toHaveAttribute(
      "href",
      "/programs",
    );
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
