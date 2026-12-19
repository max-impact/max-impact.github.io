import { act, fireEvent, render, screen } from "@testing-library/react";
import { AccentHearts } from "./AccentHearts";

const hearts = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("path")).reverse(); // left to right

describe("AccentHearts", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.documentElement.removeAttribute("style");
  });
  afterEach(() => vi.useRealTimers());

  it("starts out following the accent color", () => {
    const { container } = render(<AccentHearts />);
    hearts(container).forEach((h) =>
      expect(h.style.fill).toBe("var(--color-accent)"),
    );
  });

  it("fills hearts one at a time on hover, and resets on leave", () => {
    const { container } = render(<AccentHearts />);
    const button = screen.getByRole("button");
    fireEvent.mouseEnter(button);
    const filled = () =>
      hearts(container).map((h) => h.style.fill !== "var(--color-accent)");

    expect(filled()).toEqual([false, false, false]);
    act(() => vi.advanceTimersByTime(160));
    expect(filled()).toEqual([true, false, false]);
    act(() => vi.advanceTimersByTime(320));
    expect(filled()).toEqual([true, true, true]);

    fireEvent.mouseLeave(button);
    expect(filled()).toEqual([false, false, false]);
  });

  it("sets a new random accent on click", () => {
    document.documentElement.style.setProperty(
      "--color-accent",
      "var(--color-cerulean)",
    );
    render(<AccentHearts />);
    fireEvent.click(screen.getByRole("button"));
    const accent = document.documentElement.style.getPropertyValue(
      "--color-accent",
    );
    expect(accent).toMatch(/^var\(--color-[a-z-]+\)$/);
    expect(accent).not.toBe("var(--color-cerulean)");
  });
});
