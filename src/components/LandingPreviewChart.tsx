"use client";

import React from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

const PREVIEW_DATA = [
  { day: "Mon", queries: 420 },
  { day: "Tue", queries: 580 },
  { day: "Wed", queries: 690 },
  { day: "Thu", queries: 820 },
  { day: "Fri", queries: 960 },
  { day: "Sat", queries: 1120 },
  { day: "Sun", queries: 1290 },
];

export function LandingPreviewChart() {
  return (
    <div className="h-32 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={PREVIEW_DATA} margin={{ top: 6, right: 6, left: 6, bottom: 0 }}>
          <defs>
            <linearGradient id="medivoiceArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0D9488" stopOpacity={0.32} />
              <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            tick={{ fontSize: 10, fill: "#64748B" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "10px",
              border: "1px solid #E2E8F0",
              fontSize: "12px",
            }}
          />
          <Area
            type="monotone"
            dataKey="queries"
            stroke="#0D9488"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#medivoiceArea)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
