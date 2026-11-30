"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Eye,
  Globe,
  HeartHandshake,
  Languages,
  Lock,
  Mic,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Volume2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LandingWaveform } from "@/components/LandingWaveform";
import { LandingPreviewChart } from "@/components/LandingPreviewChart";
import { INDIAN_LANGUAGES } from "@/lib/languages";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const CHALLENGES = [
  {
    stat: "80%+",
    title: "Non-English First Speakers",
    desc: "Most digital health portals and medical reports are written in complex English, leaving hundreds of millions underserved.",
  },
  {
    stat: "22+",
    title: "Scheduled Languages & Scripts",
    desc: "India's linguistic diversity spans Devanagari, Dravidian, Perso-Arabic RTL, Ol Chiki, and Meitei Mayek scripts.",
  },
  {
    stat: "1:1,400+",
    title: "Doctor-to-Patient Gap",
    desc: "Rural communities and elderly citizens often delay care because basic preventive guidance isn't accessible in their mother tongue.",
  },
];

const FEATURES = [
  {
    icon: Mic,
    title: "Voice-First Natural Conversation",
    desc: "Tap once and speak naturally. Built on Web Speech API with live waveform feedback and smart text fallback.",
  },
  {
    icon: Globe,
    title: "All 22 Indian Scheduled Languages",
    desc: "Switch languages mid-conversation without losing context — including full RTL support for Kashmiri & Sindhi.",
  },
  {
    icon: ShieldAlert,
    title: "Emergency Red-Flag Triage",
    desc: "Real-time detection of urgent symptoms (chest pain, breathing distress, stroke signs) surfaces 108/112 emergency alerts immediately.",
  },
  {
    icon: Eye,
    title: "Elder & Low-Literacy Friendly",
    desc: "One-tap Large Text mode, adjustable speech playback speed, and jargon-free Simple Words explanations.",
  },
  {
    icon: Sparkles,
    title: "Powered by Anthropic Claude",
    desc: "Server-side Claude reasoning delivers empathetic, structured, culturally aware general health education.",
  },
  {
    icon: Lock,
    title: "Privacy-First Architecture",
    desc: "No third-party ad trackers, encrypted API routes, and transparent capability indicators for every language.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Language",
    desc: "Pick any of India's 22 Scheduled Languages — search by English name, native script, or region.",
  },
  {
    step: "02",
    title: "Speak or Type Naturally",
    desc: "Ask about symptoms, nutrition, medications, or preventive care in everyday words.",
  },
  {
    step: "03",
    title: "Safe AI Guidance",
    desc: "Claude analyzes context securely, checks for emergency red flags, and replies in simple, clear language.",
  },
  {
    step: "04",
    title: "Listen & Follow Up",
    desc: "Hear the response read aloud at your preferred pace, or switch languages anytime while keeping context.",
  },
];

export default function HomePage() {
  const { language, setLanguageCode, t } = useLanguage();
  const [demoLangCode, setDemoLangCode] = useState("hi");

  const demoLang =
    INDIAN_LANGUAGES.find((l) => l.code === demoLangCode) ?? INDIAN_LANGUAGES[0];

  const speakDemoSample = (text: string, bcp47: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = bcp47;
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden mesh-bg border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                  {t("hero.badge")}
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1F3A] leading-[1.1]">
                  {t("hero.headline")}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                  {t("hero.subheadline")}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                  <Link
                    href="/assistant"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-[#0B1F3A] via-[#0F4C5C] to-[#0D9488] shadow-lg shadow-teal-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                  >
                    <Mic className="w-5 h-5 text-cyan-300" />
                    {t("hero.primaryCta")}
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="#features"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-base font-semibold text-[#0B1F3A] bg-white border border-slate-200 hover:border-teal-300 hover:bg-slate-50 transition-all"
                  >
                    {t("hero.secondaryCta")}
                  </a>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    Safety-First Medical Guardrails
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="w-4 h-4 text-teal-600" />
                    22 Languages + RTL Support
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-teal-600" />
                    Private & Encrypted API
                  </span>
                </div>
              </motion.div>

              {/* HERO RIGHT: AI VOICE ASSISTANT + REALISTIC DASHBOARD PREVIEW */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="lg:col-span-5 space-y-4"
              >
                <div className="glass-card rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-900/10 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white shadow-sm">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#0B1F3A]">
                          MediVoice Live Preview
                        </p>
                        <p className="text-xs text-slate-500">
                          Active: {language.nativeName} ({language.name})
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      22 Languages
                    </span>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#13315C] p-5 text-white space-y-3">
                    <div className="flex items-center justify-between text-xs text-cyan-200">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                        Voice Companion Ready
                      </span>
                      <span>{language.bcp47}</span>
                    </div>
                    <LandingWaveform active />
                    <p
                      dir={language.rtl ? "rtl" : "ltr"}
                      className="text-sm text-slate-100 leading-relaxed bg-white/10 rounded-xl p-3"
                    >
                      &ldquo;{language.sampleGreeting}&rdquo;
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-[#0B1F3A]">
                        Multilingual Health Queries (Weekly)
                      </span>
                      <span className="text-[11px] font-semibold text-teal-700">
                        +34% regional reach
                      </span>
                    </div>
                    <LandingPreviewChart />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* HEALTHCARE CHALLENGES IN INDIA */}
        <section className="py-16 bg-slate-50/70 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                The Challenge
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                Why Healthcare Information Fails Millions in India
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Language barriers, medical jargon, and text-heavy interfaces exclude
                elderly citizens, rural families, and regional-language speakers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CHALLENGES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#0B1F3A] to-teal-600">
                    {item.stat}
                  </p>
                  <h3 className="text-lg font-bold text-[#0B1F3A] mt-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR SOLUTION & PLATFORM FEATURES */}
        <section id="features" className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Our Solution
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] mt-1">
                Built for Real Voices, Real Families, Real India
              </h2>
              <p className="text-slate-600 mt-3">
                MediVoice AI combines accessible voice interaction, honest browser
                capability detection, and safety-tuned Claude reasoning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-slate-200 p-6 bg-white hover:border-teal-300 hover:shadow-lg hover:shadow-teal-900/5 transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1F3A]">{feat.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 22 INDIAN LANGUAGES SHOWCASE */}
        <section className="py-16 bg-gradient-to-b from-slate-50 to-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Linguistic Inclusion
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  All 22 Indian Scheduled Languages
                </h2>
                <p className="text-slate-600 mt-1.5 text-sm sm:text-base max-w-2xl">
                  Click any language below to switch the interface immediately, or
                  inspect exact browser STT/TTS capabilities in our transparent matrix.
                </p>
              </div>
              <Link
                href="/languages"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#13315C] transition-colors shrink-0"
              >
                View Full Capability Matrix
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {INDIAN_LANGUAGES.map((lang) => {
                const isSelected = lang.code === language.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguageCode(lang.code)}
                    className={cn(
                      "p-3.5 rounded-2xl border text-left transition-all",
                      isSelected
                        ? "border-teal-500 bg-teal-50/70 ring-2 ring-teal-500/20"
                        : "border-slate-200 bg-white hover:border-teal-300"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        dir={lang.rtl ? "rtl" : "ltr"}
                        className="text-base font-bold text-[#0B1F3A] truncate"
                      >
                        {lang.nativeName}
                      </span>
                      {lang.rtl && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                          RTL
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {lang.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Simple Workflow
              </span>
              <h2 className="text-3xl font-extrabold text-[#0B1F3A] mt-1">
                How MediVoice AI Works
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 p-6 bg-slate-50/50"
                >
                  <span className="text-xs font-mono font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#0B1F3A] mt-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE VOICE DEMONSTRATION */}
        <section className="py-16 bg-[#0B1F3A] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Interactive Demonstration
                </span>
                <h2 className="text-3xl font-extrabold leading-tight">
                  Hear &amp; See Multilingual Care in Action
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Select a sample language to preview how MediVoice AI greets users
                  in their native script and supports voice playback.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["hi", "en", "bn", "ta", "te", "mr", "ks", "sd"].map((code) => {
                    const l = INDIAN_LANGUAGES.find((item) => item.code === code)!;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setDemoLangCode(code)}
                        className={cn(
                          "px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all",
                          demoLangCode === code
                            ? "bg-teal-500 text-white border-teal-400"
                            : "bg-white/10 text-slate-200 border-white/15 hover:bg-white/20"
                        )}
                      >
                        {l.nativeName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-white/10 border border-white/15 p-6 sm:p-8 space-y-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-cyan-300 font-semibold uppercase">
                      {demoLang.name} • {demoLang.script}
                    </p>
                    <h3 className="text-xl font-bold mt-0.5">{demoLang.nativeName}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakDemoSample(demoLang.sampleGreeting, demoLang.bcp47)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#0B1F3A] text-xs font-bold transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                    Play Greeting
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-[#0B1F3A]/80 border border-white/10 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-slate-400 mb-1">
                      Sample User Question
                    </p>
                    <p
                      dir={demoLang.rtl ? "rtl" : "ltr"}
                      className="text-sm sm:text-base text-white font-medium"
                    >
                      {demoLang.sampleQuestion}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-teal-950/60 border border-teal-400/30 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-teal-300 mb-1">
                      MediVoice AI Greeting
                    </p>
                    <p
                      dir={demoLang.rtl ? "rtl" : "ltr"}
                      className="text-sm sm:text-base text-teal-50"
                    >
                      {demoLang.sampleGreeting}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Link
                    href="/assistant"
                    onClick={() => setLanguageCode(demoLang.code)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:text-cyan-200"
                  >
                    Continue in {demoLang.name} inside Voice Assistant
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACCESSIBILITY & SAFETY */}
        <section className="py-16 bg-slate-50/70 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-white border border-slate-200 p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B1F3A]">
                Accessibility by Design
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Designed for elderly parents, rural community health workers, and
                first-time smartphone users.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Large &amp; Extra-Large readable typography modes
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Automatic RTL layout mirroring for Kashmiri &amp; Sindhi
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Adjustable voice playback speed &amp; Simple Words mode
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B1F3A]">
                Clinical Safety &amp; Privacy
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Built with responsible healthcare AI guardrails and transparent
                capability reporting.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
                <li className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-rose-600 shrink-0" />
                  Instant 108 / 112 emergency banner for red-flag symptoms
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                  Clear non-diagnostic disclaimers in the user&apos;s own language
                </li>
                <li className="flex items-center gap-2.5">
                  <Lock className="w-4 h-4 text-teal-600 shrink-0" />
                  API keys remain strictly server-side in Next.js API routes
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ABOUT THE INNOVATION */}
        <section id="about" className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-teal-600 text-white flex items-center justify-center mx-auto">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B1F3A]">
              About MediVoice AI
            </h2>
            <p className="text-slate-600 leading-relaxed">
              MediVoice AI was architected to bridge India&apos;s healthcare literacy
              divide. By pairing natural voice interfaces with Anthropic Claude&apos;s
              multilingual reasoning and honest browser capability fallbacks, any
              citizen can understand preventive care, nutrition, and when to seek
              medical attention — in the language they trust most.
            </p>
            <div className="pt-2">
              <Link
                href="/assistant"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold shadow-md transition-all"
              >
                <Activity className="w-5 h-5" />
                Launch MediVoice AI Assistant
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
