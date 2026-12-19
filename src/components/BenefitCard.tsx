import type { BenefitStatus } from "@/lib/companies";
import { Badge } from "./Badge";
import { Card } from "./Card";
import { DescriptionList, type DescriptionItem } from "./DescriptionList";

type BenefitCardProps = {
  title: string;
  status: BenefitStatus;
  /** Shown only when the benefit is offered. Items with no value are skipped. */
  details?: { label: string; value?: string }[];
};

const STATUS_DISPLAY = {
  program: { label: "offered", tone: "highlight", badge: "solid", note: undefined },
  none: {
    label: "not found",
    tone: "subtle",
    badge: "outline",
    note: "We didn’t find this benefit for this company.",
  },
  unknown: {
    label: "unconfirmed",
    tone: "dashed",
    badge: "outline",
    note: "We couldn’t confirm whether this is offered.",
  },
} as const satisfies Record<
  BenefitStatus,
  {
    label: string;
    tone: "highlight" | "subtle" | "dashed";
    badge: "solid" | "outline";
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
        <Badge variant={display.badge}>{display.label}</Badge>
      </div>
      {items.length > 0 && <DescriptionList items={items} className="mt-2" />}
      {display.note && (
        <p className="mt-2 text-sm italic text-ink-secondary">{display.note}</p>
      )}
    </Card>
  );
}
