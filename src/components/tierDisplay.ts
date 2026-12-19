import type { Tier } from "@/lib/companies";

/**
 * How full an offered benefit's heart is for each relative-rank tier, how its
 * accessible label names the tier, and the tooltip shown on hover.
 */
export const TIER_DISPLAY = {
  S: { fill: 1 / 3, label: "relatively low", tooltip: "Nice" },
  M: { fill: 2 / 3, label: "pretty good", tooltip: "Pretty good" },
  L: { fill: 1, label: "top tier", tooltip: "Really great!" },
} as const satisfies Record<Tier, { fill: number; label: string; tooltip: string }>;
