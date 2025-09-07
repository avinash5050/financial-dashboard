// components/cards/AumSipCards.tsx
"use client";

import React from "react";
import { ArrowUp, ArrowDown, Eye } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  momChange: number; // e.g. +3.5 or -2.1
  onView?: () => void;
};

function StatCard({ title, value, momChange, onView }: StatCardProps) {
  const isPositive = momChange >= 0;
  const MomIcon = isPositive ? ArrowUp : ArrowDown;
  const momColor = isPositive ? "text-green-600" : "text-red-600";

  return (
    <div className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-300">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-50">
            {value}
          </h3>
        </div>
        <div
          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-50 dark:bg-slate-700/60 ${momColor}`}
        >
          <MomIcon size={14} />
          <span className="text-sm font-medium">
            {Math.abs(momChange).toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-slate-400">Month-over-month change</p>
        <button
          onClick={onView}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700/60 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm font-medium transition"
        >
          <Eye size={14} />
          View Report
        </button>
      </div>
    </div>
  );
}

export default function AumSipCards() {
  // Example static values (replace with props, hooks, or API data)
  const aum = {
    title: "AUM",
    value: "₹ 12,34,56,789",
    momChange: 3.72,
  };

  const sip = {
    title: "SIP",
    value: "₹ 1,23,456",
    momChange: -1.14,
  };

  const viewReport = (which: string) => {
    alert(`View report: ${which}`);
  };

  return (
    <section className="w-full">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4">
          <StatCard
            title={aum.title}
            value={aum.value}
            momChange={aum.momChange}
            onView={() => viewReport(aum.title)}
          />

          <StatCard
            title={sip.title}
            value={sip.value}
            momChange={sip.momChange}
            onView={() => viewReport(sip.title)}
          />
        </div>
      </div>
    </section>
  );
}
