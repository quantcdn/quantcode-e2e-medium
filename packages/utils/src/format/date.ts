/**
 * Date formatting utilities.
 *
 * formatDate emits the day without a leading zero (D/MM/YYYY). The day is
 * formatted via Number() because the en-AU `2-digit` day option would add a
 * leading zero; the locale already orders the fields day-first.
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
