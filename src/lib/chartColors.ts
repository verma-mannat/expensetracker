/**
 * Single source of truth for data-visualization colors.
 *
 * Chart *data* colors are encodings (a category always maps to the same hue in
 * both themes), so they live here as a palette rather than as CSS theme tokens.
 * Chart *chrome* (axis ticks, grid lines, tooltips) DOES need to adapt to the
 * active theme — use getChartTheme(theme) for that.
 */

export type ThemeName = "light" | "dark";

/** Stable categorical palette for series without a fixed category. */
export const CHART_PALETTE = [
  "#6366F1", // indigo
  "#F59E0B", // amber
  "#22C55E", // green
  "#EF4444", // red
  "#3B82F6", // blue
  "#A855F7", // purple
  "#EC4899", // pink
  "#14B8A6", // teal
  "#06B6D4", // cyan
  "#F97316", // orange
  "#EAB308", // yellow
  "#10B981", // emerald
];

/** Fixed color per spending category (consistent across the app). */
export const CATEGORY_COLORS: Record<string, string> = {
  Food: "#F97316",
  Transport: "#3B82F6",
  Rent: "#F43F5E",
  Entertainment: "#A855F7",
  Education: "#10B981",
  Software: "#6366F1",
  Health: "#EC4899",
  Shopping: "#14B8A6",
  Gifts: "#EF4444",
  Salary: "#22C55E",
  Investments: "#06B6D4",
  Utilities: "#EAB308",
};

export function categoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? "#9CA3AF";
}

/** Theme-aware chart chrome colors (ticks, grid, tooltip). */
export function getChartTheme(theme: ThemeName) {
  const dark = theme === "dark";
  return {
    tick: dark ? "#94A3B8" : "#6B7280",
    grid: dark ? "rgba(148, 163, 184, 0.14)" : "rgba(17, 24, 39, 0.06)",
    tooltipBg: dark ? "rgba(15, 23, 42, 0.96)" : "rgba(255, 255, 255, 0.98)",
    tooltipText: dark ? "#F8FAFC" : "#111827",
    tooltipBorder: dark ? "rgba(148, 163, 184, 0.2)" : "rgba(17, 24, 39, 0.08)",
  };
}
