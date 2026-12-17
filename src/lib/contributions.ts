// Each entry: [date "YYYY-MM-DD", level 0-4, contributions]
export type Day = [string, number, number];

/** Parses the HTML of github.com/users/<name>/contributions into date-sorted days. */
export function parseContributions(html: string): Day[] {
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g)) {
    counts.set(id!, Number(/^\s*([\d,]+) contribution/.exec(text!)?.[1]?.replace(/,/g, "") ?? 0));
  }

  const days: Day[] = [];
  for (const [cell] of html.matchAll(/<td\s[^>]*data-date="[^>]*>/g)) {
    const attr = (name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(cell)?.[1] ?? "";
    days.push([attr("data-date"), Number(attr("data-level")), counts.get(attr("id")) ?? 0]);
  }
  // GitHub's table is ordered by weekday row, not by date.
  return days.sort((a, b) => a[0].localeCompare(b[0]));
}
