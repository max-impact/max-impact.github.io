"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon } from "./ChevronIcon";

export type Slide = {
  /** A path under public/, e.g. "/programs/wake/group.jpg". */
  src: string;
  alt: string;
};

type SlideshowProps = {
  /** Names the slideshow for screen readers, e.g. "Photos from WAKE programs". */
  label: string;
  /** Photos at a 3:2 ratio; others are cropped to fit. */
  slides: readonly Slide[];
  className?: string;
};

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`${direction === "previous" ? "Previous" : "Next"} photo`}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 cursor-pointer place-items-center rounded-full border-2 border-accent text-ink transition-colors hover:bg-accent-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40"
    >
      <ChevronIcon
        className={`size-4 ${direction === "previous" ? "rotate-90" : "-rotate-90"}`}
      />
    </button>
  );
}

/**
 * A row of photos that scrolls sideways, with more than one in view and the
 * next peeking in. Swipe, scroll, use the arrow keys, or the buttons below,
 * which move one photo at a time.
 */
export function Slideshow({ label, slides, className = "" }: SlideshowProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  /** Turns each button off once the row can't scroll further that way. */
  function updateEnds() {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 1);
  }

  // The row may already fit, or stop fitting, as the window changes size.
  useEffect(() => {
    updateEnds();
    window.addEventListener("resize", updateEnds);
    return () => window.removeEventListener("resize", updateEnds);
  }, []);

  /** Scrolls by one photo and the gap after it. */
  function step(direction: 1 | -1) {
    const track = trackRef.current;
    const [first, second] = track ? ([...track.children] as HTMLElement[]) : [];
    if (!track || !first) return;
    const width = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    track.scrollBy({ left: direction * width, behavior: "smooth" });
  }

  return (
    <section aria-roledescription="carousel" aria-label={label} className={className}>
      <ul
        ref={trackRef}
        onScroll={updateEnds}
        // Focusable so the arrow keys scroll it.
        tabIndex={0}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth rounded-lg [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <li
            key={slide.src}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="relative aspect-[3/2] w-[70%] shrink-0 snap-start overflow-hidden rounded-lg sm:w-[44%]"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 44vw, 70vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        <ArrowButton direction="previous" disabled={atStart} onClick={() => step(-1)} />
        <ArrowButton direction="next" disabled={atEnd} onClick={() => step(1)} />
      </div>
    </section>
  );
}
