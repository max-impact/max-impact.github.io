/** "$10,000.00" -> 10000. Undefined for anything that isn't a dollar amount. */
export function parseDollars(text?: string): number | undefined {
  const match = text?.match(/^\$?([\d,]+(?:\.\d+)?)$/);
  return match ? Number(match[1].replaceAll(",", "")) : undefined;
}

/** 3450 -> "$3,450", to the whole dollar. */
export function formatDollars(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}
