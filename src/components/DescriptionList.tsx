export type DescriptionItem = { label: string; value: string };

type DescriptionListProps = {
  items: DescriptionItem[];
  className?: string;
};

/** Label and value pairs in two aligned columns. */
export function DescriptionList({ items, className = "" }: DescriptionListProps) {
  return (
    <dl
      className={`grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm ${className}`.trim()}
    >
      {items.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="italic text-ink-secondary">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
