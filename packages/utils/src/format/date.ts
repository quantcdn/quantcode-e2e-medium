/**
 * Date formatting utilities.
 *
 * formatDate returns D/MM/YYYY (e.g. 5/03/2024). en-AU ICU data pads the day
 * (05/03/2024) and its output can vary between ICU versions, so we build the
 * string explicitly from formatToParts: unpadded day, 2-digit month, year.
 * This keeps the result independent of the runtime's ICU data.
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
