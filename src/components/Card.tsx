import type { ComponentPropsWithoutRef } from "react";

type CardTone = "accent" | "highlight" | "subtle" | "dashed";
type CardSize = "lg" | "md" | "flush";

type CardProps = ComponentPropsWithoutRef<"section"> & {
  /** Border and fill. Defaults to an accent border. */
  tone?: CardTone;
  /**
   * lg: a page-level card. md: a card nested inside another. flush: no
   * padding, clipped to its corners, for media that runs to the edges.
   */
  size?: CardSize;
  /** Lifts the card off the page with a shadow and accent halo. */
  floating?: boolean;
};

const tones: Record<CardTone, string> = {
  accent: "border-accent bg-canvas",
  highlight: "border-accent bg-accent-tint",
  subtle: "border-ink/20 bg-canvas",
  dashed: "border-dashed border-ink/30 bg-canvas",
};

const sizes: Record<CardSize, string> = {
  lg: "rounded-card p-8 sm:p-10",
  md: "rounded-lg px-4 py-3 sm:px-5 sm:py-4",
  flush: "overflow-hidden rounded-card",
};

export function Card({
  tone = "accent",
  size = "lg",
  floating = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <section
      className={`border-2 text-ink ${tones[tone]} ${sizes[size]} ${floating ? "shadow-float" : ""} ${className}`.trim()}
      {...props}
    />
  );
}
