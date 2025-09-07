// components/charts/ClientsBubbleChart.tsx
"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { x: 10, y: 30, z: 200, name: "Client A" },
  { x: 20, y: 50, z: 300, name: "Client B" },
  { x: 30, y: 70, z: 150, name: "Client C" },
  { x: 40, y: 100, z: 400, name: "Client D" },
  { x: 50, y: 120, z: 250, name: "Client E" },
];

const colors = ["#6366f1", "#22c55e", "#eab308", "#ef4444", "#06b6d4"];

export default function ClientsBubbleChart() {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md w-full">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
        Clients Bubble Chart
      </h2>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="x" name="AUM" tick={{ fill: "#64748b" }} />
            <YAxis dataKey="y" name="Clients" tick={{ fill: "#64748b" }} />
            <ZAxis dataKey="z" range={[80, 400]} />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
              }}
              labelStyle={{ color: "#334155" }}
            />
            <Scatter data={data}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
