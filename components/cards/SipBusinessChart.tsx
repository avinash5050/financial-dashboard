// components/charts/SipBusinessChart.tsx
"use client";

import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", sip: 4000, growth: 2400 },
  { month: "Feb", sip: 3000, growth: 1398 },
  { month: "Mar", sip: 2000, growth: 9800 },
  { month: "Apr", sip: 2780, growth: 3908 },
  { month: "May", sip: 1890, growth: 4800 },
];

export default function SipBusinessChart() {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md w-full">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
        SIP Business
      </h2>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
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
            <Bar dataKey="sip" barSize={40} fill="#6366f1" radius={[6, 6, 0, 0]} />
            <Line type="monotone" dataKey="growth" stroke="#ef4444" strokeWidth={2} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
