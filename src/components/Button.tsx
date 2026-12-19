import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "tertiary";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-ink-on-dark hover:brightness-110",
  tertiary: "text-ink hover:bg-accent-tint",
};

/** Shared by Button and ButtonLink so a link can look like a button. */
function buttonClassName(variant: ButtonVariant, className: string) {
  const base =
    "cursor-pointer [text-transform:inherit] rounded-lg px-4 py-3 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";
  return `${base} ${variants[variant]} ${className}`.trim();
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, `w-full ${className}`)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: ButtonVariant;
};

/** A navigation link styled as a button, sized to its text. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonClassName(variant, `inline-block ${className}`)}
      {...props}
    />
  );
}
