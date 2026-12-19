import type { ComponentPropsWithoutRef } from "react";

type BadgeVariant = "solid" | "outline";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  /** solid: filled with the accent. outline: a quieter, ink-colored outline. */
  variant?: BadgeVariant;
};

const variants: Record<BadgeVariant, string> = {
  solid: "border-accent bg-accent text-ink-on-dark",
  outline: "border-current text-ink/70",
};

/** A small status pill. */
export function Badge({ variant = "solid", className = "", ...props }: BadgeProps) {
  return (
    <span
      className={`whitespace-nowrap rounded-full border-2 px-3 py-0.5 text-xs font-bold italic ${variants[variant]} ${className}`.trim()}
      {...props}
    />
  );
}
