// components/charts/MonthlyMISChart.tsx
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", purchases: 4000, redemptions: 2400, sip: 2400 },
  { month: "Feb", purchases: 3000, redemptions: 1398, sip: 2210 },
  { month: "Mar", purchases: 2000, redemptions: 9800, sip: 2290 },
  { month: "Apr", purchases: 2780, redemptions: 3908, sip: 2000 },
  { month: "May", purchases: 1890, redemptions: 4800, sip: 2181 },
];

export default function MonthlyMISChart() {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md w-full">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
        Monthly MIS
      </h2>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-slate-200 dark:stroke-slate-700"
            />
            <XAxis dataKey="month" tick={{ fill: "#64748b" }} />
            <YAxis tick={{ fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
              }}
              labelStyle={{ color: "#334155" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="purchases"
              stroke="#6366f1"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="redemptions"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="sip"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
