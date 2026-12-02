/**
 * Date formatting utilities.
 *
 * formatDate returns D/MM/YYYY (en-AU order). en-AU zero-pads the day even
 * with `day: "numeric"`, so the parts are read via formatToParts and the day
 * is converted with Number() to drop the padding.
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
