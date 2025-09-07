// app/api/dashboard/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    aum: { value: "₹12,34,56,789", mom: 2.4 },
    sip: { value: "₹45,67,890", mom: -1.2 },
    stats: {
      purchases: 125,
      redemptions: 34,
      rejected: 5,
      sipRejected: 8,
      newSip: 22,
    },
    clientsBubble: [
      { x: 10, y: 20, r: 12, label: "Client A" },
      { x: 30, y: 40, r: 8, label: "Client B" },
      { x: 50, y: 60, r: 15, label: "Client C" },
    ],
    sipBusiness: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
      bar: [100, 150, 120, 170, 200],
      line: [90, 140, 100, 160, 190],
    },
    monthlyMIS: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
      datasets: [
        { name: "MIS 1", data: [10, 20, 30, 25, 40] },
        { name: "MIS 2", data: [5, 15, 25, 20, 30] },
        { name: "MIS 3", data: [12, 18, 22, 28, 35] },
      ],
    },
  };

  return NextResponse.json(data);
}
