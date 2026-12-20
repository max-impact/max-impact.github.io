import { Card } from "./Card";

type StatProps = {
  /** The figure itself, e.g. "94%". */
  value: string;
  /** What the figure counts, read after it. */
  label: string;
};

/** A headline figure over a short label, on a highlighted card. */
export function Stat({ value, label }: StatProps) {
  return (
    <Card tone="highlight" size="md" className="flex flex-col gap-1">
      <span className="text-3xl font-bold tracking-tight text-accent">{value}</span>
      <span className="text-sm leading-snug text-ink-secondary">{label}</span>
    </Card>
  );
}
