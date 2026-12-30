import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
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
import type { DailyActivity } from "@/types/dashboard";
import { formatShortDate } from "@/utils/format";

export function SystemActivityChart({ data }: { data?: DailyActivity[] }) {
  const rows = useMemo(
    () => data?.map((d) => ({ ...d, label: formatShortDate(d.date) })),
    [data],
  );
  return (
    <ChartCard
      title="System activity"
      description="Questions asked and documents uploaded, last 14 days"
      loading={!rows}
      className="xl:col-span-2"
    >
      <div className="min-h-[280px] w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={rows}
            margin={{ top: 12, right: 12, left: -16, bottom: 4 }}
          >
            <defs>
              <linearGradient id="queriesAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={chartColors.primary}
                  stopOpacity={0.32}
                />
                <stop
                  offset="60%"
                  stopColor={chartColors.primary}
                  stopOpacity={0.08}
                />
                <stop
                  offset="100%"
                  stopColor={chartColors.primary}
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="uploadsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={chartColors.warning}
                  stopOpacity={0.28}
                />
                <stop
                  offset="60%"
                  stopColor={chartColors.warning}
                  stopOpacity={0.07}
                />
                <stop
                  offset="100%"
                  stopColor={chartColors.warning}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="label" {...axisProps} />
            <YAxis
              domain={[0, "auto"]}
              allowDecimals={false}
              {...axisProps}
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            />
            <Area
              type="monotone"
              dataKey="queries"
              name="Questions"
              stroke={chartColors.primary}
              strokeWidth={2.5}
              fill="url(#queriesAreaGrad)"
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
            <Area
              type="monotone"
              dataKey="uploads"
              name="Uploads"
              stroke={chartColors.warning}
              strokeWidth={2.5}
              fill="url(#uploadsAreaGrad)"
              dot={{
                r: 3.5,
                fill: chartColors.warning,
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5.5,
                fill: chartColors.warning,
                stroke: "#ffffff",
                strokeWidth: 2.5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
