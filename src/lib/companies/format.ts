/**
 * VTO's paid time as days: "2.5" -> "2.5 days", "1" -> "1 day". Anything
 * other than a bare number ("15 hours (minimum)") stays as written.
 */
export function daysText(paidTime: string): string {
  if (!/^\d+(\.\d+)?$/.test(paidTime)) return paidTime;
  return `${paidTime} ${Number(paidTime) === 1 ? "day" : "days"}`;
}
