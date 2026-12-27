"use client";

import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard, ChartTooltip } from "./ChartCard";

type Props = {
  title: string;
  description: string;
  categoryName: string;
  valueName: string;
  data: { label: string; value: number | null }[];
  format: (value: number | null) => string;
};

/** 모든 막대에 값을 직접 표시하므로 세로축과 격자는 생략한다. */
export function ColumnChart({
  title,
  description,
  categoryName,
  valueName,
  data,
  format,
}: Props) {
  return (
    <ChartCard
      title={title}
      description={description}
      table={{
        headers: [categoryName, valueName],
        rows: data.map((d) => ({ key: d.label, cells: [d.label, format(d.value)] })),
      }}
    >
      <ResponsiveContainer
        width="100%"
        height={220}
        initialDimension={{ width: 320, height: 220 }}
      >
        <BarChart data={data} margin={{ top: 20, right: 0, bottom: 0, left: 0 }}>
          <XAxis
            dataKey="label"
            interval={0}
            tickLine={false}
            axisLine={{ stroke: "var(--axis)" }}
            tick={{ fill: "var(--muted)", fontSize: 12 }}
          />
          <YAxis hide domain={[0, "dataMax"]} />
          <Tooltip
            cursor={{ fill: "var(--grid)", opacity: 0.5 }}
            isAnimationActive={false}
            content={({ active, payload }) => {
              const item = payload?.[0]?.payload as Props["data"][number] | undefined;
              return active && item ? (
                <ChartTooltip value={format(item.value)} label={item.label} />
              ) : null;
            }}
          />
          <Bar
            dataKey="value"
            name={valueName}
            fill="var(--accent)"
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="value"
              position="top"
              fill="var(--foreground)"
              fontSize={12}
              formatter={(value) => (typeof value === "number" ? format(value) : "")}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
