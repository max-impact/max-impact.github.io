import type { BenefitStatus, Tier } from "@/lib/companies";
import { Card } from "./Card";
import { DescriptionList, type DescriptionItem } from "./DescriptionList";
import { HeartIcon } from "./HeartIcon";
import { TIER_DISPLAY, UNTIERED_DISPLAY } from "./tierDisplay";
import { Tooltip } from "./Tooltip";

type BenefitCardProps = {
  title: string;
  status: BenefitStatus;
  /**
   * How the benefit ranks against other companies'. The heart of an offered
   * benefit fills a third, two thirds or all the way by tier; without one it is
   * just an outline. Hovering the heart says how good the benefit is, or
   * that we don't know the details.
   */
  tier?: Tier;
  /** Shown only when the benefit is offered. Items with no value are skipped. */
  details?: { label: string; value?: string }[];
};

const STATUS_DISPLAY = {
  program: { tone: "highlight", note: undefined },
  none: {
    tone: "subtle",
    note: "We didn’t find this benefit for this company.",
  },
  unknown: {
    tone: "dashed",
    note: "We couldn’t confirm whether this is offered.",
  },
} as const satisfies Record<
  BenefitStatus,
  { tone: "highlight" | "subtle" | "dashed"; note?: string }
>;

/**
 * One benefit (e.g. donation matching) and whether a company offers it. Only
 * an offered benefit has a heart; otherwise the note says why not.
 */
export function BenefitCard({ title, status, tier, details = [] }: BenefitCardProps) {
  const display = STATUS_DISPLAY[status];
  const tierDisplay = tier ? TIER_DISPLAY[tier] : undefined;
  const heartDisplay = tierDisplay ?? UNTIERED_DISPLAY;
  const heart = status === "program" && (
    <Tooltip text={heartDisplay.label}>
      <HeartIcon
        fill={heartDisplay.fill}
        label={tierDisplay ? `offered, ${tierDisplay.label}` : UNTIERED_DISPLAY.label}
        className="h-6 w-auto"
      />
    </Tooltip>
  );
  const items =
    status === "program"
      ? details.filter((item): item is DescriptionItem => !!item.value)
      : [];

  return (
    <Card size="md" tone={display.tone}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold">{title}</h2>
        {heart}
      </div>
      {items.length > 0 && <DescriptionList items={items} className="mt-2" />}
      {display.note && (
        <p className="mt-2 text-sm italic text-ink-secondary">{display.note}</p>
      )}
    </Card>
  );
}
