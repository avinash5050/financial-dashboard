// components/dashboard/TransactionStats.tsx
"use client";

import React from "react";
import StatCard from "@/components/common/StatCard";

export default function TransactionStats() {
  const stats = [
    { title: "Purchases", value: "₹12.5 Cr", change: 4.5 },
    { title: "Redemptions", value: "₹8.2 Cr", change: -2.1 },
    { title: "Rejected Transactions", value: 120, change: -1.5 },
    { title: "SIP Rejections", value: 45, change: -0.8 },
    { title: "New SIP", value: 320, change: 6.2 },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {stats.map((s) => (
        <StatCard
          key={s.title}
          title={s.title}
          value={s.value}
          change={s.change}
        />
      ))}
    </div>
  );
}
