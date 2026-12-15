/**
 * Date formatting utilities.
 *
 * formatDate returns D/MM/YYYY (e.g. 5/03/2024). The en-AU ICU data
 * zero-pads the day even when `day: 'numeric'` is requested, so
 * `formatToParts` is used and the day is converted with `Number()` to strip
 * the padding, while the month stays zero-padded via `month: '2-digit'`.
 */
export function formatDate(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  return `${Number(get("day"))}/${get("month")}/${get("year")}`
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("en-AU", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date)
}
