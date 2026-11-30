"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Globe,
  Info,
  Mic,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { INDIAN_LANGUAGES, type CapabilityLevel } from "@/lib/languages";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

function StatusPill({
  level,
  label,
}: {
  level: CapabilityLevel | "full" | "core" | "fallback";
  label: string;
}) {
  const styles =
    level === "supported" || level === "full"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : level === "limited" || level === "core"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
        styles
      )}
    >
      {label}
    </span>
  );
}

export default function LanguagesMatrixPage() {
  const { languageCode, setLanguageCode } = useLanguage();
  const [query, setQuery] = useState("");
  const [browserSttSupported, setBrowserSttSupported] = useState<boolean | null>(
    null
  );
  const [browserVoiceLangs, setBrowserVoiceLangs] = useState<string[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const w = window as unknown as {
        SpeechRecognition?: unknown;
        webkitSpeechRecognition?: unknown;
      };
      setBrowserSttSupported(
        Boolean(w.SpeechRecognition || w.webkitSpeechRecognition)
      );

      if ("speechSynthesis" in window) {
        const voices = window.speechSynthesis.getVoices();
        setBrowserVoiceLangs(voices.map((v) => v.lang.toLowerCase()));
      }
    }, 0);

    const loadVoices = () => {
      if ("speechSynthesis" in window) {
        const voices = window.speechSynthesis.getVoices();
        setBrowserVoiceLangs(voices.map((v) => v.lang.toLowerCase()));
      }
    };
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    return () => window.clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDIAN_LANGUAGES;
    return INDIAN_LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.script.toLowerCase().includes(q) ||
        l.region.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <Globe className="w-4 h-4" />
              Transparent Capability Matrix
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F3A]">
              22 Indian Scheduled Languages Support
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm sm:text-base">
              We honestly distinguish between full Claude AI text understanding
              across all 22 languages and actual browser Web Speech API
              availability for Speech Recognition (STT) and Speech Synthesis (TTS).
            </p>
          </div>
          <Link
            href="/assistant"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0B1F3A] text-white text-sm font-bold hover:bg-[#13315C] shrink-0"
          >
            <Mic className="w-4 h-4 text-cyan-300" />
            Open Voice Assistant
          </Link>
        </div>

        {/* LIVE BROWSER CAPABILITY DETECTOR */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold text-[#0B1F3A]">
                Live Browser Capability Check
              </p>
              <p className="text-slate-600 text-xs mt-0.5">
                Detected in your current browser:{" "}
                <strong>
                  SpeechRecognition:{" "}
                  {browserSttSupported === null
                    ? "Checking..."
                    : browserSttSupported
                    ? "Available"
                    : "Unavailable (Text Fallback Active)"}
                </strong>{" "}
                •{" "}
                <strong>
                  Installed TTS Voices: {browserVoiceLangs.length}
                </strong>
              </p>
            </div>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter languages or scripts..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
          </div>
        </div>

        {/* MATRIX TABLE */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Language &amp; Script</th>
                  <th className="py-3.5 px-4">Interface UI</th>
                  <th className="py-3.5 px-4">Claude AI Chat</th>
                  <th className="py-3.5 px-4">Speech Input (STT)</th>
                  <th className="py-3.5 px-4">Speech Output (TTS)</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((lang) => {
                  const active = lang.code === languageCode;
                  const detectedTts = browserVoiceLangs.some((v) =>
                    v.startsWith(lang.code.toLowerCase())
                  );
                  return (
                    <tr
                      key={lang.code}
                      className={cn(
                        "hover:bg-slate-50/70 transition-colors",
                        active && "bg-teal-50/40"
                      )}
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            dir={lang.rtl ? "rtl" : "ltr"}
                            className="font-bold text-[#0B1F3A] text-base"
                          >
                            {lang.nativeName}
                          </span>
                          {lang.rtl && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                              RTL
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {lang.name} • {lang.script} ({lang.bcp47})
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusPill
                          level={lang.uiTranslation}
                          label={
                            lang.uiTranslation === "full"
                              ? "Full UI"
                              : lang.uiTranslation === "core"
                              ? "Core + EN Fallback"
                              : "English Fallback"
                          }
                        />
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                          <Sparkles className="w-3 h-3" />
                          Full Support
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusPill
                          level={lang.speechRecognition}
                          label={
                            lang.speechRecognition === "supported"
                              ? "Web Speech"
                              : lang.speechRecognition === "limited"
                              ? "Partial Browser"
                              : "Text Fallback"
                          }
                        />
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <StatusPill
                            level={lang.speechSynthesis}
                            label={
                              lang.speechSynthesis === "supported"
                                ? "Supported"
                                : lang.speechSynthesis === "limited"
                                ? "OS Dependent"
                                : "Visual Text"
                            }
                          />
                          {detectedTts && (
                            <span
                              title="Voice installed in this browser"
                              className="text-emerald-600"
                            >
                              <Volume2 className="w-4 h-4" />
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setLanguageCode(lang.code)}
                          className={cn(
                            "px-3 py-1.5 rounded-xl text-xs font-bold transition-colors",
                            active
                              ? "bg-teal-600 text-white"
                              : "bg-slate-100 text-[#0B1F3A] hover:bg-teal-50 hover:text-teal-700"
                          )}
                        >
                          {active ? (
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Active
                            </span>
                          ) : (
                            "Select"
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
