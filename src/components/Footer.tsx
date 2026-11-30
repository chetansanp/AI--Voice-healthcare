"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, PhoneCall, ShieldCheck } from "lucide-react";

export function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return (
    <footer className="bg-[#0B1F3A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-400 flex items-center justify-center text-white">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">MediVoice AI</span>
                <p className="text-xs text-cyan-300">
                  Your Health. Your Language. Your AI Companion.
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Making trusted general healthcare information accessible across all 22
              Indian Scheduled Languages through natural voice and accessible AI.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-200 text-xs">
              <PhoneCall className="w-4 h-4 text-rose-400 shrink-0" />
              <span>
                Medical Emergency in India? Call <strong>108</strong> (Ambulance) or{" "}
                <strong>112</strong> immediately.
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/assistant" className="hover:text-cyan-300 transition-colors">
                  AI Voice Assistant
                </Link>
              </li>
              <li>
                <Link href="/languages" className="hover:text-cyan-300 transition-colors">
                  22-Language Matrix
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-cyan-300 transition-colors">
                  Health Insights
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-cyan-300 transition-colors">
                  Sign In / Demo Access
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Trust & Safety</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>General health education only — not a medical diagnosis.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Server-side encrypted API routing; zero third-party ad tracking.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} MediVoice AI. Built for Inclusive Healthcare in India.</p>
          <p>Next.js App Router • Anthropic Claude • Supabase • Web Speech API</p>
        </div>
      </div>
    </footer>
  );
}
