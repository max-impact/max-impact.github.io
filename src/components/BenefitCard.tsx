import type { BenefitStatus } from "@/lib/companies";
import { Card } from "./Card";
import { DescriptionList, type DescriptionItem } from "./DescriptionList";
import { HeartIcon } from "./HeartIcon";

type BenefitCardProps = {
  title: string;
  status: BenefitStatus;
  /** Shown only when the benefit is offered. Items with no value are skipped. */
  details?: { label: string; value?: string }[];
};

const STATUS_DISPLAY = {
  program: { label: "offered", tone: "highlight", heart: "filled", note: undefined },
  none: {
    label: "not found",
    tone: "subtle",
    heart: "outline",
    note: "We didn’t find this benefit for this company.",
  },
  unknown: {
    label: "unconfirmed",
    tone: "dashed",
    heart: "outline",
    note: "We couldn’t confirm whether this is offered.",
  },
} as const satisfies Record<
  BenefitStatus,
  {
    label: string;
    tone: "highlight" | "subtle" | "dashed";
    heart: "filled" | "outline";
    note?: string;
  }
>;

/** One benefit (e.g. donation matching) and whether a company offers it. */
export function BenefitCard({ title, status, details = [] }: BenefitCardProps) {
  const display = STATUS_DISPLAY[status];
  const items =
    status === "program"
      ? details.filter((item): item is DescriptionItem => !!item.value)
      : [];

  return (
    <Card size="md" tone={display.tone}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold">{title}</h2>
        <HeartIcon variant={display.heart} label={display.label} className="h-6 w-auto" />
      </div>
      {items.length > 0 && <DescriptionList items={items} className="mt-2" />}
      {display.note && (
        <p className="mt-2 text-sm italic text-ink-secondary">{display.note}</p>
      )}
    </Card>
  );
}
