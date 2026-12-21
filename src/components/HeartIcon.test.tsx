import { render, screen } from "@testing-library/react";
import { HeartIcon } from "./HeartIcon";

describe("HeartIcon", () => {
  it("fills a heart fully by default", () => {
    render(<HeartIcon label="full" />);
    const heart = screen.getByRole("img", { name: "full" });
    expect(heart).toHaveAttribute("fill", "currentColor");
    expect(heart.querySelectorAll("path")).toHaveLength(1);
  });

  it("fills a partial heart's area from the bottom up, inside an outline", () => {
    render(<HeartIcon fill={0.5} label="half" />);
    const heart = screen.getByRole("img", { name: "half" });
    expect(heart).toHaveAttribute("fill", "none");
    const [fillPath] = heart.querySelectorAll("path");
    expect(fillPath).toHaveAttribute("fill", "currentColor");
    // Half the area is 61.8% of the height, so the top 38.2% is clipped off.
    const top = Number(fillPath.style.clipPath.match(/^inset\(([\d.]+)%/)?.[1]);
    expect(top).toBeCloseTo(38.2);
  });

  it("draws just the outline when nothing is filled", () => {
    render(<HeartIcon fill={0} label="empty" />);
    const heart = screen.getByRole("img", { name: "empty" });
    expect(heart).toHaveAttribute("fill", "none");
    expect(heart.querySelectorAll("path")).toHaveLength(1);
  });
});
