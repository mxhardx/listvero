/**
 * Format a GitHub star count for display. Returns null when the count is
 * 0, missing, or not a finite number, so hubs for independent reference
 * repos (and any other post without a meaningful star count) never show
 * "0 stars". Release tags are unaffected.
 */
export function starCountLabel(
  stars: number | null | undefined,
  style: "text" | "card" | "badge" = "text",
): string | null {
  if (typeof stars !== "number" || !Number.isFinite(stars) || stars <= 0) {
    return null;
  }
  if (style === "badge") return `★ ${stars.toLocaleString()}`;
  if (style === "card") return ` · ★ ${stars.toLocaleString()}`;
  return ` · ${stars.toLocaleString()} stars`;
}
