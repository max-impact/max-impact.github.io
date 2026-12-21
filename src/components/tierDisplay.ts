import type { Tier } from "@/lib/companies";

type HeartDisplay = { fill: number; label: string };

/**
 * How full an offered benefit's heart is for each relative-rank tier, and
 * the name of the tier (its accessible label and hover text).
 */
export const TIER_DISPLAY = {
  S: { fill: 1 / 3, label: "Good" },
  M: { fill: 2 / 3, label: "Great" },
  L: { fill: 1, label: "Best" },
} as const satisfies Record<Tier, HeartDisplay>;

/** An offered benefit we have no tier for: just the outline. */
export const UNTIERED_DISPLAY = { fill: 0, label: "Offered, but details unknown" } as const satisfies HeartDisplay;

/** Every heart an offered benefit can show, best first, for the key. */
export const HEART_KEY: HeartDisplay[] = [
  TIER_DISPLAY.L,
  TIER_DISPLAY.M,
  TIER_DISPLAY.S,
  UNTIERED_DISPLAY,
];
