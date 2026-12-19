import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="max, home"
      className="text-2xl font-bold italic tracking-tight text-ink"
    >
      Max
    </Link>
  );
}
