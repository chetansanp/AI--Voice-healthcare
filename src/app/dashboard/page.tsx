"use client";

import React from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Globe,
  Mic,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const LANGUAGE_USAGE = [
  { language: "Hindi", sessions: 4280 },
  { language: "Bengali", sessions: 1920 },
  { language: "Tamil", sessions: 1640 },
  { language: "Telugu", sessions: 1510 },
  { language: "Marathi", sessions: 1380 },
  { language: "Gujarati", sessions: 940 },
  { language: "Kannada", sessions: 860 },
  { language: "Others (15)", sessions: 1470 },
];

const TOPIC_DISTRIBUTION = [
  { name: "Preventive & Diet", value: 34, color: "#0D9488" },
  { name: "Fever & Seasonal", value: 26, color: "#06B6D4" },
  { name: "Chronic Care (BP/Sugar)", value: 22, color: "#0B1F3A" },
  { name: "Maternal & Child", value: 12, color: "#14B8A6" },
  { name: "Emergency Triage", value: 6, color: "#E11D48" },
];

const KPIS = [
  {
    label: "Scheduled Languages",
    value: "22 / 22",
    sub: "Including 2 RTL (Kashmiri & Sindhi)",
    icon: Globe,
  },
  {
    label: "Voice-First Sessions",
    value: "68.4%",
    sub: "Web Speech STT + Audio Playback",
    icon: Mic,
  },
  {
    label: "Avg. Response Clarity",
    value: "Grade 5",
    sub: "Simple Words Accessibility Mode",
    icon: Sparkles,
  },
  {
    label: "Red-Flag Triage",
    value: "< 150ms",
    sub: "Instant 108 / 112 Safety Routing",
    icon: ShieldAlert,
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Platform Analytics Preview
            </span>
            <h1 className="text-3xl font-extrabold text-[#0B1F3A] mt-1">
              Healthcare Accessibility Insights
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Illustrative regional adoption, voice interaction, and topic
              distribution metrics across India.
            </p>
          </div>
          <Link
            href="/assistant"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#0B1F3A] to-teal-600 text-white text-sm font-bold shadow-sm hover:opacity-95 shrink-0"
          >
            <Activity className="w-4 h-4" />
            Try Voice Assistant
          </Link>
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KPIS.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    {kpi.label}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl font-extrabold text-[#0B1F3A] mt-2">
                  {kpi.value}
                </p>
                <p className="text-xs text-slate-500 mt-1">{kpi.sub}</p>
              </div>
            );
          })}
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  Regional Language Consultation Volume
                </h2>
                <p className="text-xs text-slate-500">
                  Simulated benchmark distribution across Indian language groups
                </p>
              </div>
              <Users className="w-5 h-5 text-teal-600" />
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={LANGUAGE_USAGE}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="language"
                    tick={{ fontSize: 11, fill: "#475569" }}
                  />
                  <YAxis tick={{ fontSize: 11, fill: "#475569" }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E2E8F0",
                    }}
                  />
                  <Bar
                    dataKey="sessions"
                    fill="#0D9488"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col">
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Health Query Categories
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Share of preventive care, chronic guidance, and emergency triage
            </p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TOPIC_DISTRIBUTION}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {TOPIC_DISTRIBUTION.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
              {TOPIC_DISTRIBUTION.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-slate-600 truncate">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
