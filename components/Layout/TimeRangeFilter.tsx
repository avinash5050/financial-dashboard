// components/layout/TimeRangeFilter.tsx
"use client";

import React, { useState } from "react";

type TimeRange = "3d" | "7d" | "10d" | "30d";

type Props = {
  defaultRange?: TimeRange;
  onChange?: (range: TimeRange) => void;
};

const ranges: { label: string; value: TimeRange }[] = [
  { label: "3 Days", value: "3d" },
  { label: "7 Days", value: "7d" },
  { label: "10 Days", value: "10d" },
  { label: "30 Days", value: "30d" },
];

export default function TimeRangeFilter({
  defaultRange = "7d",
  onChange,
}: Props) {
  const [selected, setSelected] = useState<TimeRange>(defaultRange);

  const handleClick = (value: TimeRange) => {
    setSelected(value);
    onChange?.(value);
  };

  return (
    <div className="flex gap-3 flex-wrap">
      {ranges.map((r) => (
        <button
          key={r.value}
          onClick={() => handleClick(r.value)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            selected === r.value
              ? "bg-blue-600 text-white shadow"
              : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600"
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
