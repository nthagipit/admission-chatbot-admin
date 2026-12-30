import type { CSSProperties } from "react";

export const chartColors = {
  primary: "#4b6a9b",
  success: "#2f7d4e",
  warning: "#9a6b16",
  danger: "#b4434a",
  muted: "#64748b",
  grid: "#dde3ec",
};

export const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fontSize: 12, fill: chartColors.muted },
} as const;

export const tooltipStyle: CSSProperties = {
  borderRadius: 8,
  border: "1px solid #e2e8f0",
  boxShadow: "0 8px 24px rgb(15 23 42 / 0.12)",
  fontSize: 12,
};
