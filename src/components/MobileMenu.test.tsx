import { fireEvent, render, screen } from "@testing-library/react";
import { MobileMenu } from "./MobileMenu";

const openMenu = () => fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
const dialog = () => screen.queryByRole("dialog", { name: "Menu" });

describe("MobileMenu", () => {
  afterEach(() => document.body.removeAttribute("style"));

  it("starts closed", () => {
    render(<MobileMenu />);
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(dialog()).not.toBeInTheDocument();
  });

  it("opens full screen with the logo, then about, rankings and programs", () => {
    render(<MobileMenu />);
    openMenu();
    expect(dialog()).toBeInTheDocument();
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual([
      "Max",
      "about",
      "rankings",
      "programs",
    ]);
    expect(screen.getByRole("link", { name: "max, home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes on a link, the logo, the X, or Escape, and hands focus back", () => {
    render(<MobileMenu />);

    openMenu();
    fireEvent.click(screen.getByRole("link", { name: "about" }));
    expect(dialog()).not.toBeInTheDocument();

    openMenu();
    fireEvent.click(screen.getByRole("link", { name: "max, home" }));
    expect(dialog()).not.toBeInTheDocument();

    openMenu();
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(dialog()).not.toBeInTheDocument();

    openMenu();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(dialog()).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
    expect(document.body.style.overflow).toBe("");
  });
});
