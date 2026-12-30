import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartCard from "@/components/shared/ChartCard";
import {
  axisProps,
  chartColors,
  tooltipStyle,
} from "@/components/shared/chart-theme";
import type { DailyCount } from "@/types/dashboard";
import { formatShortDate } from "@/utils/format";

export function ConversationsChart({ data }: { data?: DailyCount[] }) {
  const rows = useMemo(
    () =>
      data?.map((d) => ({ label: formatShortDate(d.date), count: d.count })),
    [data],
  );
  return (
    <ChartCard
      title="Conversations by day"
      description="Last 14 days"
      loading={!rows}
      className="xl:col-span-2"
    >
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart
          data={rows}
          margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id="conversationsAreaGrad"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={chartColors.primary}
                stopOpacity={0.34}
              />
              <stop
                offset="60%"
                stopColor={chartColors.primary}
                stopOpacity={0.1}
              />
              <stop
                offset="100%"
                stopColor={chartColors.primary}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={chartColors.grid} />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis allowDecimals={false} {...axisProps} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="count"
            name="Conversations"
            stroke={chartColors.primary}
            strokeWidth={2.5}
            fill="url(#conversationsAreaGrad)"
            dot={{
              r: 3.5,
              fill: chartColors.primary,
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 5.5,
              fill: chartColors.primary,
              stroke: "#ffffff",
              strokeWidth: 2.5,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
