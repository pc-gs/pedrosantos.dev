export function dateLabel(iso: string, short = false) {
  return new Date(iso).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    month: short ? "short" : "long",
    day: "numeric",
    year: "numeric",
  });
}
