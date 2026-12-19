import { fireEvent, render, screen } from "@testing-library/react";
import { Button, ButtonLink } from "./Button";

describe("Button", () => {
  it("renders children and defaults to type=button", () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole("button", { name: "Go" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("forwards click handlers", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("ButtonLink", () => {
  it("renders a link to the given page", () => {
    render(<ButtonLink href="/rankings">See all</ButtonLink>);
    expect(screen.getByRole("link", { name: "See all" })).toHaveAttribute(
      "href",
      "/rankings",
    );
  });
});
