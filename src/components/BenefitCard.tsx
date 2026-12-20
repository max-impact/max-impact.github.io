import type { BenefitStatus, Tier } from "@/lib/companies";
import { Card } from "./Card";
import { DescriptionList, type DescriptionItem } from "./DescriptionList";
import { HeartIcon } from "./HeartIcon";
import { TIER_DISPLAY } from "./tierDisplay";
import { Tooltip } from "./Tooltip";

type BenefitCardProps = {
  title: string;
  status: BenefitStatus;
  /**
   * How the benefit ranks against other companies'. The heart of an offered
   * benefit fills a third, two thirds or all the way by tier; fully without one.
   * Hovering a tiered heart says how good the benefit is.
   */
  tier?: Tier;
  /** Shown only when the benefit is offered. Items with no value are skipped. */
  details?: { label: string; value?: string }[];
  /** Details and quotes about the benefit, shown only when it is offered. Line breaks are kept. */
  notes?: string;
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
export function BenefitCard({ title, status, tier, details = [], notes }: BenefitCardProps) {
  const display = STATUS_DISPLAY[status];
  const tierDisplay = status === "program" && tier ? TIER_DISPLAY[tier] : undefined;
  const label = [display.label, tierDisplay?.label].filter(Boolean).join(", ");
  const heart = (
    <HeartIcon
      variant={display.heart}
      fill={tierDisplay?.fill}
      label={label}
      className="h-6 w-auto"
    />
  );
  const items =
    status === "program"
      ? details.filter((item): item is DescriptionItem => !!item.value)
      : [];

  return (
    <Card size="md" tone={display.tone}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold">{title}</h2>
        {tierDisplay ? (
          <Tooltip text={tierDisplay.tooltip}>{heart}</Tooltip>
        ) : (
          heart
        )}
      </div>
      {items.length > 0 && <DescriptionList items={items} className="mt-2" />}
      {status === "program" && notes && (
        <p className="mt-2 whitespace-pre-line break-words text-sm text-ink-secondary">
          {notes}
        </p>
      )}
      {display.note && (
        <p className="mt-2 text-sm italic text-ink-secondary">{display.note}</p>
      )}
    </Card>
  );
}
