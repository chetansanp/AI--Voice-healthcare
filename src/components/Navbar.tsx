"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ChevronDown, Globe, Menu, Mic, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSelectorModal } from "@/components/LanguageSelectorModal";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { language, t } = useLanguage();
  const pathname = usePathname();
  const [langModalOpen, setLangModalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/#features", label: t("nav.features") },
    { href: "/#how-it-works", label: t("nav.howItWorks") },
    { href: "/languages", label: t("nav.languages") },
    { href: "/#about", label: t("nav.about") },
    { href: "/dashboard", label: t("nav.dashboard") },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B1F3A] via-[#0D9488] to-[#06B6D4] flex items-center justify-center text-white shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div className="leading-none">
              <span className="text-lg font-extrabold tracking-tight text-[#0B1F3A]">
                MediVoice{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500">
                  AI
                </span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-500 mt-0.5">
                22 Indian Languages
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "text-teal-700 bg-teal-50"
                      : "text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100/70"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-teal-400 text-xs sm:text-sm font-semibold text-[#0B1F3A] transition-all"
              title="Switch language"
            >
              <Globe className="w-4 h-4 text-teal-600" />
              <span className="max-w-[96px] truncate">{language.nativeName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <Link
              href="/login"
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors"
            >
              {t("nav.login")}
            </Link>

            <Link
              href="/assistant"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0B1F3A] to-[#0D9488] hover:opacity-95 shadow-sm transition-all"
            >
              <Mic className="w-4 h-4" />
              {t("nav.getStarted")}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-100 flex gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#0B1F3A]"
              >
                {t("nav.login")}
              </Link>
              <Link
                href="/assistant"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-3 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold"
              >
                {t("nav.getStarted")}
              </Link>
            </div>
          </div>
        )}
      </header>

      <LanguageSelectorModal
        open={langModalOpen}
        onClose={() => setLangModalOpen(false)}
      />
    </>
  );
}
