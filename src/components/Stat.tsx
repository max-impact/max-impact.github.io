import { Card } from "./Card";

type StatVariant = "accent" | "unavailable";

type StatProps = {
  /** The figure itself, e.g. "94%". */
  value: string;
  /** What the figure counts, read after it. */
  label: string;
  /**
   * accent: a figure that counts, on a highlighted card.
   * unavailable: greyed out on a dashed card, like a benefit we didn't find.
   */
  variant?: StatVariant;
  /** A short aside under the label, e.g. why the figure is unavailable. */
  note?: string;
};

const variants = {
  accent: { tone: "highlight", value: "text-accent" },
  unavailable: { tone: "dashed", value: "text-ink-secondary" },
} as const;

/** A headline figure over a short label. */
export function Stat({ value, label, variant = "accent", note }: StatProps) {
  const display = variants[variant];
  return (
    <Card tone={display.tone} size="md" className="flex flex-col gap-1">
      <span className={`text-3xl font-bold tracking-tight ${display.value}`}>
        {value}
      </span>
      <span className="text-sm leading-snug text-ink-secondary">{label}</span>
      {note && (
        <span className="text-sm italic leading-snug text-ink-secondary">{note}</span>
      )}
    </Card>
  );
}
