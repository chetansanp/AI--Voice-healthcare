"use client";

import React, { useMemo, useState } from "react";
import { Check, Globe, Mic, Search, Sparkles, Volume2, X } from "lucide-react";
import { INDIAN_LANGUAGES, type IndianLanguage } from "@/lib/languages";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageSelectorModalProps {
  open: boolean;
  onClose: () => void;
  onSelect?: (lang: IndianLanguage) => void;
}

export function LanguageSelectorModal({
  open,
  onClose,
  onSelect,
}: LanguageSelectorModalProps) {
  const { languageCode, setLanguageCode, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [filterVoiceOnly, setFilterVoiceOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIAN_LANGUAGES.filter((lang) => {
      if (filterVoiceOnly && lang.speechRecognition === "fallback") {
        return false;
      }
      if (!q) return true;
      return (
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.script.toLowerCase().includes(q) ||
        lang.region.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
      );
    });
  }, [query, filterVoiceOnly]);

  if (!open) return null;

  const handleChoose = (lang: IndianLanguage) => {
    setLanguageCode(lang.code);
    onSelect?.(lang);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t("common.selectLanguage")}
    >
      <div className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[88vh]">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-[#0B1F3A] to-[#13315C] text-white">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-cyan-300" />
            <div>
              <h2 className="text-lg font-bold leading-tight">
                {t("common.selectLanguage")}
              </h2>
              <p className="text-xs text-cyan-100/90">
                All 22 Indian Scheduled Languages • Instant switch without page reload
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close language selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("common.searchLanguages")}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              autoFocus
            />
          </div>
          <button
            type="button"
            onClick={() => setFilterVoiceOnly((v) => !v)}
            className={cn(
              "px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 whitespace-nowrap",
              filterVoiceOnly
                ? "bg-teal-600 text-white border-teal-600"
                : "bg-white text-slate-600 border-slate-200 hover:border-teal-300"
            )}
          >
            <Mic className="w-3.5 h-3.5" />
            Voice-Ready Only
          </button>
        </div>

        <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((lang) => {
            const active = lang.code === languageCode;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleChoose(lang)}
                className={cn(
                  "text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 group",
                  active
                    ? "border-teal-500 bg-teal-50/60 ring-2 ring-teal-500/20"
                    : "border-slate-200 hover:border-teal-300 hover:bg-slate-50/80"
                )}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      dir={lang.rtl ? "rtl" : "ltr"}
                      className="text-base font-bold text-[#0B1F3A]"
                    >
                      {lang.nativeName}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      ({lang.name})
                    </span>
                    {lang.rtl && (
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                        RTL
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {lang.script} • {lang.region}
                  </p>
                  <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/70">
                      <Sparkles className="w-2.5 h-2.5" />
                      Claude AI
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border",
                        lang.speechRecognition === "supported"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : lang.speechRecognition === "limited"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      )}
                    >
                      <Mic className="w-2.5 h-2.5" />
                      {lang.speechRecognition === "supported"
                        ? "Voice STT"
                        : lang.speechRecognition === "limited"
                        ? "Partial STT"
                        : "Text Input"}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border",
                        lang.speechSynthesis === "supported"
                          ? "bg-cyan-50 text-cyan-700 border-cyan-200"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      )}
                    >
                      <Volume2 className="w-2.5 h-2.5" />
                      {lang.speechSynthesis === "supported"
                        ? "Voice TTS"
                        : lang.speechSynthesis === "limited"
                        ? "OS TTS"
                        : "Text"}
                    </span>
                  </div>
                </div>
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                    active
                      ? "bg-teal-600 text-white"
                      : "border border-slate-300 text-transparent group-hover:border-teal-400"
                  )}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full py-10 text-center text-sm text-slate-500">
              No languages matched &ldquo;{query}&rdquo;. Try searching in English or native script.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
