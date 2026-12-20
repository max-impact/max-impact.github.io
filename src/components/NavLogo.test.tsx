import { render, screen } from "@testing-library/react";
import { NavLogo } from "./NavLogo";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

describe("NavLogo", () => {
  it("is left out on home", () => {
    pathname = "/";
    const { container } = render(<NavLogo />);
    expect(container).toBeEmptyDOMElement();
  });

  it.each(["/about/", "/programs/", "/programs/wake/", "/company/adobe/"])(
    "links home on %s",
    (path) => {
      pathname = path;
      render(<NavLogo />);
      expect(screen.getByRole("link", { name: "max, home" })).toHaveAttribute("href", "/");
    },
  );
});
