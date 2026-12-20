import { fireEvent, render, screen } from "@testing-library/react";
import { Slideshow } from "./Slideshow";

const slides = [
  { src: "/a.jpg", alt: "First photo" },
  { src: "/b.jpg", alt: "Second photo" },
  { src: "/c.jpg", alt: "Third photo" },
];

/** jsdom has no layout, so give the row a width wider than its view. */
function sizeTrack(track: HTMLElement, scrollLeft = 0) {
  Object.defineProperties(track, {
    scrollWidth: { configurable: true, value: 900 },
    clientWidth: { configurable: true, value: 400 },
    scrollLeft: { configurable: true, writable: true, value: scrollLeft },
  });
  fireEvent.scroll(track);
}

function renderSlideshow() {
  render(<Slideshow label="Photos" slides={slides} />);
  return screen.getByRole("list", { name: "Photos" });
}

describe("Slideshow", () => {
  it("shows every photo with its alt text, as numbered slides", () => {
    renderSlideshow();
    expect(screen.getByRole("region", { name: "Photos" })).toBeInTheDocument();
    expect(screen.getAllByRole("img").map((img) => img.getAttribute("alt"))).toEqual([
      "First photo",
      "Second photo",
      "Third photo",
    ]);
    expect(screen.getByRole("listitem", { name: "2 of 3" })).toBeInTheDocument();
  });

  it("turns off Previous at the start and Next at the end", () => {
    const track = renderSlideshow();
    const previous = screen.getByRole("button", { name: "Previous photo" });
    const next = screen.getByRole("button", { name: "Next photo" });

    sizeTrack(track, 0);
    expect(previous).toBeDisabled();
    expect(next).toBeEnabled();

    sizeTrack(track, 500);
    expect(previous).toBeEnabled();
    expect(next).toBeDisabled();
  });

  it("scrolls one photo along when Next is pressed", () => {
    const track = renderSlideshow();
    sizeTrack(track);
    track.scrollBy = vi.fn();
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(track.scrollBy).toHaveBeenCalledWith({ left: expect.any(Number), behavior: "smooth" });
  });
});
