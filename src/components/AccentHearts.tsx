"use client";

import { useEffect, useRef, useState } from "react";
import { HeartsIcon } from "./HeartsIcon";

/** The accent choices: names of the `--color-*` tokens in globals.css. */
const ACCENT_NAMES = [
  "cerulean",
  "lavender",
  "hot-pink",
  "coral",
  "marigold",
  "electric",
];

const FILL_DELAY_MS = 160;

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Which palette color is the site accent right now, if we can tell. */
function currentAccentName(): string | undefined {
  const root = document.documentElement;
  const inline = root.style
    .getPropertyValue("--color-accent")
    .match(/^var\(--color-(.+)\)$/);
  if (inline) return inline[1];
  const styles = getComputedStyle(root);
  const accent = styles.getPropertyValue("--color-accent").trim().toLowerCase();
  if (!accent) return undefined;
  return ACCENT_NAMES.find(
    (name) =>
      styles.getPropertyValue(`--color-${name}`).trim().toLowerCase() ===
      accent,
  );
}

function otherAccents(): string[] {
  const current = currentAccentName();
  return ACCENT_NAMES.filter((name) => name !== current);
}

/**
 * Nav hearts. They follow the site accent. Hover fills them one by one with
 * other theme colors; clicking makes a random theme color the site accent.
 */
export function AccentHearts() {
  const [fills, setFills] = useState<(string | undefined)[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  function stopFilling() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }

  useEffect(() => stopFilling, []);

  function startFilling() {
    stopFilling();
    setFills([]);
    shuffled(otherAccents())
      .slice(0, 3)
      .forEach((name, i) => {
        timers.current.push(
          setTimeout(
            () =>
              setFills((prev) => {
                const next = [...prev];
                next[i] = `var(--color-${name})`;
                return next;
              }),
            (i + 1) * FILL_DELAY_MS,
          ),
        );
      });
  }

  function resetHearts() {
    stopFilling();
    setFills([]);
  }

  function pickRandomAccent() {
    const choices = otherAccents();
    const name = choices[Math.floor(Math.random() * choices.length)];
    document.documentElement.style.setProperty(
      "--color-accent",
      `var(--color-${name})`,
    );
    // Hearts go back to following the (new) accent.
    resetHearts();
  }

  return (
    <button
      type="button"
      aria-label="Surprise me: change the accent color"
      onMouseEnter={startFilling}
      onMouseLeave={resetHearts}
      onFocus={startFilling}
      onBlur={resetHearts}
      onClick={pickRandomAccent}
      className="cursor-pointer rounded text-3xl leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <HeartsIcon className="h-[0.85em] w-auto" fills={fills} />
    </button>
  );
}
