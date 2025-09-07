// components/common/StatCard.tsx
"use client";

import React from "react";

export type StatCardProps = {
  title: string;
  value: string | number;
  change?: number; // % MoM change (optional)
};

export default function StatCard({ title, value, change }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-md flex flex-col gap-2 w-full">
      <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {title}
      </h3>
      <p className="text-2xl font-bold text-slate-800 dark:text-white">
        {value}
      </p>
      {change !== undefined && (
        <span
          className={`text-sm font-medium ${
            isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          {isPositive ? `▲ ${change}%` : `▼ ${Math.abs(change)}%`}
        </span>
      )}
    </div>
  );
}
