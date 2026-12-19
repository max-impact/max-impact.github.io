import type { ComponentPropsWithoutRef } from "react";

type CardProps = ComponentPropsWithoutRef<"section"> & { floating?: boolean };

export function Card({ floating = false, className = "", ...props }: CardProps) {
  const base =
    "rounded-card border-2 border-accent bg-canvas p-8 text-ink sm:p-10";
  return (
    <section
      className={`${base} ${floating ? "shadow-float" : ""} ${className}`.trim()}
      {...props}
    />
  );
}
