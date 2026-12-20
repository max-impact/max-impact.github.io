import { render, screen } from "@testing-library/react";
import { NavLogo, showsNavLogo } from "./NavLogo";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

describe("showsNavLogo", () => {
  it("is on for a program's own page only", () => {
    expect(showsNavLogo("/programs/wake/")).toBe(true);
    expect(showsNavLogo("/programs/wake")).toBe(true);
    expect(showsNavLogo("/programs/")).toBe(false);
    expect(showsNavLogo("/")).toBe(false);
    expect(showsNavLogo("/company/adobe/")).toBe(false);
    expect(showsNavLogo(null)).toBe(false);
  });
});

describe("NavLogo", () => {
  it("links home on a program page", () => {
    pathname = "/programs/wake/";
    render(<NavLogo />);
    expect(screen.getByRole("link", { name: "max, home" })).toHaveAttribute("href", "/");
  });

  it("renders nothing elsewhere", () => {
    pathname = "/about/";
    const { container } = render(<NavLogo />);
    expect(container).toBeEmptyDOMElement();
  });
});
