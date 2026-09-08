"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

type WeeklyPoint = { day: string; units: number };

export function WeeklyChart({ data }: { data: WeeklyPoint[] }) {
  const peak = Math.max(...data.map((d) => d.units));

  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="28%">
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6F7375", fontSize: 11 }}
            tickFormatter={(day: string) => {
              const point = data.find((entry) => entry.day === day);
              return point ? `${day} ${point.units}` : day;
            }}
          />
          <YAxis hide domain={[0, peak + 6]} />
          <Bar dataKey="units" radius={[4, 4, 0, 0]} maxBarSize={28}>
            {data.map((entry) => (
              <Cell
                key={entry.day}
                fill={entry.units === peak ? "#C2954B" : "#071B2D"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

type HourlyPoint = { hour: string; units: number };

export function HourlyChart({ data }: { data: HourlyPoint[] }) {
  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="22%">
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6F7375", fontSize: 11 }}
          />
          <YAxis hide />
          <Bar dataKey="units" fill="#C2954B" radius={[4, 4, 0, 0]} maxBarSize={26} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
