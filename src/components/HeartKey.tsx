import { HeartIcon } from "./HeartIcon";
import { HEART_KEY } from "./tierDisplay";

/**
 * What the companies table's hearts mean, in the ink color so they read as
 * examples, not data. No heart means not offered.
 */
export function HeartKey({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Heart key"
      className={`flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-secondary ${className}`.trim()}
    >
      {HEART_KEY.map(({ fill, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <HeartIcon fill={fill} tone="ink" className="h-4 w-auto" />
          {label}
        </li>
      ))}
    </ul>
  );
}
