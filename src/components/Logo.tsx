import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="max, home"
      className="flex items-center gap-1 text-3xl font-bold italic tracking-tight text-accent"
    >
      Max
    </Link>
  );
}
