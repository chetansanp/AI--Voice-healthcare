"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bot,
  Globe,
  Mic,
  MicOff,
  PhoneCall,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Type,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { LanguageSelectorModal } from "@/components/LanguageSelectorModal";
import { LandingWaveform } from "@/components/LandingWaveform";
import { useLanguage, type FontScale } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system-note";
  content: string;
  languageCode: string;
  isEmergency?: boolean;
  provider?: "claude" | "demo";
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEvent {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

function getSpeechRecognitionConstructor():
  | (new () => SpeechRecognitionInstance)
  | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export default function AssistantPage() {
  const { language, t, accessibility, updateAccessibility } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-1",
      role: "assistant",
      content: language.sampleGreeting,
      languageCode: language.code,
    },
  ]);
  const [input, setInput] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [langModalOpen, setLangModalOpen] = useState(false);
  const [sttError, setSttError] = useState<string | null>(null);
  const [apiProvider, setApiProvider] = useState<"claude" | "demo" | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const prevLangRef = useRef<string>(language.code);

  // Add context-preserved note when language is switched mid-conversation
  useEffect(() => {
    if (prevLangRef.current !== language.code) {
      setMessages((prev) => {
        if (prev.length <= 1) {
          return [
            {
              id: `welcome-${language.code}-${Date.now()}`,
              role: "assistant",
              content: language.sampleGreeting,
              languageCode: language.code,
            },
          ];
        }
        return [
          ...prev,
          {
            id: `lang-switch-${Date.now()}`,
            role: "system-note",
            content: `${t("assistant.switchLanguageNote")} (${language.nativeName} — ${language.name})`,
            languageCode: language.code,
          },
        ];
      });
      prevLangRef.current = language.code;
      setSttError(null);
    }
  }, [language, t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingMessageId(null);
  }, []);

  const speakText = useCallback(
    (text: string, bcp47: string, messageId?: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[*#_`]/g, "");
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = bcp47;
      utterance.rate = accessibility.speechRate;

      const voices = window.speechSynthesis.getVoices();
      const exactVoice =
        voices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase()) ??
        voices.find((v) =>
          v.lang.toLowerCase().startsWith(bcp47.split("-")[0].toLowerCase())
        );
      if (exactVoice) {
        utterance.voice = exactVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        if (messageId) setSpeakingMessageId(messageId);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeakingMessageId(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeakingMessageId(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [accessibility.speechRate]
  );

  const sendMessage = useCallback(
    async (textToSend: string) => {
      const trimmed = textToSend.trim();
      if (!trimmed || isLoading) return;

      stopSpeaking();
      setSttError(null);

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
        languageCode: language.code,
      };

      const historyPayload = messages
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        }));

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setInterimTranscript("");
      setIsLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            languageCode: language.code,
            history: historyPayload,
            simpleMode: accessibility.simpleMode,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to get response");
        }

        const assistantMsgId = `assistant-${Date.now()}`;
        const assistantMsg: ChatMessage = {
          id: assistantMsgId,
          role: "assistant",
          content: data.reply,
          languageCode: language.code,
          isEmergency: Boolean(data.isEmergency),
          provider: data.provider,
        };

        setApiProvider(data.provider ?? "demo");
        setMessages((prev) => [...prev, assistantMsg]);

        if (accessibility.autoSpeak) {
          speakText(data.reply, language.bcp47, assistantMsgId);
        }
      } catch (err) {
        const errorText =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content: errorText,
            languageCode: language.code,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [
      accessibility.autoSpeak,
      accessibility.simpleMode,
      isLoading,
      language.bcp47,
      language.code,
      messages,
      speakText,
      stopSpeaking,
    ]
  );

  const toggleMicrophone = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor = getSpeechRecognitionConstructor();
    if (!SpeechRecognitionCtor) {
      setSttError(
        "Web Speech Recognition is not supported in this browser. Please use Chrome/Edge or type your question below."
      );
      return;
    }

    if (language.speechRecognition === "fallback") {
      setSttError(t("assistant.sttUnsupported"));
      return;
    }

    stopSpeaking();
    setSttError(null);

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = language.bcp47;
    recognition.interimResults = true;
    recognition.continuous = false;

    let finalText = "";

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          finalText += res[0].transcript + " ";
        } else {
          interim += res[0].transcript;
        }
      }
      setInterimTranscript(finalText + interim);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === "not-allowed") {
        setSttError(
          "Microphone permission was denied. Please allow mic access or type your question."
        );
      } else if (event.error !== "aborted") {
        setSttError(
          `Voice input issue (${event.error}). You can type your question anytime.`
        );
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      const spoken = finalText.trim();
      if (spoken) {
        sendMessage(spoken);
      }
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleClearChat = () => {
    stopSpeaking();
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: language.sampleGreeting,
        languageCode: language.code,
      },
    ]);
  };

  const textSizeClass =
    accessibility.fontScale === "xlarge"
      ? "text-lg leading-relaxed"
      : accessibility.fontScale === "large"
      ? "text-base leading-relaxed"
      : "text-sm sm:text-[15px] leading-relaxed";

  const hasEmergency = messages.some((m) => m.isEmergency);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
        {/* TOP CONTROL BAR */}
        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B1F3A] to-teal-600 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base sm:text-lg font-extrabold text-[#0B1F3A]">
                  {t("assistant.title")}
                </h1>
                {apiProvider && (
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border",
                      apiProvider === "claude"
                        ? "bg-teal-50 text-teal-700 border-teal-200"
                        : "bg-amber-50 text-amber-800 border-amber-200"
                    )}
                  >
                    {apiProvider === "claude" ? "Live Claude API" : "Demo AI Mode"}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{t("assistant.subtitle")}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              {language.nativeName} ({language.name})
            </button>

            <button
              type="button"
              onClick={() =>
                updateAccessibility({ autoSpeak: !accessibility.autoSpeak })
              }
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors",
                accessibility.autoSpeak
                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                  : "bg-white text-slate-600 border-slate-200"
              )}
            >
              {accessibility.autoSpeak ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              {t("assistant.autoSpeak")}
            </button>

            <button
              type="button"
              onClick={() => {
                const order: FontScale[] = ["normal", "large", "xlarge"];
                const next =
                  order[(order.indexOf(accessibility.fontScale) + 1) % order.length];
                updateAccessibility({ fontScale: next });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:border-teal-300"
            >
              <Type className="w-3.5 h-3.5" />
              {t("assistant.elderMode")}: {accessibility.fontScale.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() =>
                updateAccessibility({ simpleMode: !accessibility.simpleMode })
              }
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors",
                accessibility.simpleMode
                  ? "bg-cyan-50 text-cyan-800 border-cyan-200"
                  : "bg-white text-slate-600 border-slate-200"
              )}
            >
              {t("assistant.simpleMode")}
            </button>

            <button
              type="button"
              onClick={handleClearChat}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t("assistant.clearChat")}
            </button>
          </div>
        </div>

        {/* EMERGENCY ALERT BANNER */}
        {hasEmergency && (
          <div className="rounded-2xl bg-rose-50 border border-rose-300 p-4 flex items-start gap-3 text-rose-950 shadow-sm">
            <PhoneCall className="w-5 h-5 text-rose-600 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-xs sm:text-sm">
              <p className="font-extrabold">{t("assistant.emergencyTitle")}</p>
              <p className="mt-0.5 text-rose-900">{t("assistant.emergencyBody")}</p>
            </div>
          </div>
        )}

        {/* MAIN CONVERSATION + VOICE DOCK */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[540px]">
          {/* LEFT: VOICE CONTROL STAGE */}
          <div className="lg:col-span-4 rounded-3xl bg-gradient-to-b from-[#0B1F3A] to-[#13315C] text-white p-6 flex flex-col justify-between gap-6 shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-cyan-200">
                <span>Active Voice Locale</span>
                <span className="font-mono">{language.bcp47}</span>
              </div>
              <p className="text-xl font-bold">{language.nativeName}</p>
              <p className="text-xs text-slate-300">{language.notes}</p>
            </div>

            <div className="flex flex-col items-center justify-center py-4 space-y-5">
              <div className="relative">
                {isListening && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-cyan-400/30"
                    animate={{ scale: [1, 1.45, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                <button
                  type="button"
                  onClick={toggleMicrophone}
                  disabled={isLoading}
                  aria-label={isListening ? "Stop listening" : "Start voice input"}
                  className={cn(
                    "relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all",
                    isListening
                      ? "bg-rose-500 hover:bg-rose-600 scale-105"
                      : "bg-gradient-to-br from-teal-400 to-cyan-500 hover:scale-105 text-[#0B1F3A]"
                  )}
                >
                  {isListening ? (
                    <MicOff className="w-9 h-9 text-white" />
                  ) : (
                    <Mic className="w-9 h-9" />
                  )}
                </button>
              </div>

              <div className="text-center space-y-2">
                <p className="text-sm font-bold text-white">
                  {isListening
                    ? t("assistant.listening")
                    : isLoading
                    ? t("assistant.thinking")
                    : isSpeaking
                    ? t("assistant.speaking")
                    : t("assistant.micTap")}
                </p>
                <LandingWaveform active={isListening || isSpeaking} />
                {interimTranscript && (
                  <p
                    dir={language.rtl ? "rtl" : "ltr"}
                    className="text-xs bg-white/10 rounded-xl px-3 py-2 text-cyan-100 max-w-xs"
                  >
                    {interimTranscript}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Speech Speed</span>
                <div className="flex gap-1">
                  {[0.8, 0.95, 1.15].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => updateAccessibility({ speechRate: rate })}
                      className={cn(
                        "px-2 py-0.5 rounded-lg text-[11px] font-semibold",
                        accessibility.speechRate === rate
                          ? "bg-cyan-400 text-[#0B1F3A]"
                          : "bg-white/10 text-slate-200"
                      )}
                    >
                      {rate === 0.8 ? "Slow" : rate === 0.95 ? "Normal" : "Fast"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/10 p-3 text-[11px] text-slate-200 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                <span>{t("assistant.disclaimer")}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: CHAT TRANSCRIPT & INPUT */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col overflow-hidden">
            {sttError && (
              <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{sttError}</span>
              </div>
            )}

            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[480px]">
              {messages.map((msg) => {
                if (msg.role === "system-note") {
                  return (
                    <div key={msg.id} className="flex justify-center">
                      <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                        {msg.content}
                      </span>
                    </div>
                  );
                }

                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-3",
                      isUser ? "justify-end" : "justify-start"
                    )}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 mt-1">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      dir={language.rtl ? "rtl" : "ltr"}
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-3 whitespace-pre-wrap",
                        textSizeClass,
                        isUser
                          ? "bg-[#0B1F3A] text-white rounded-tr-sm"
                          : msg.isEmergency
                          ? "bg-rose-50 border border-rose-200 text-rose-950 rounded-tl-sm"
                          : "bg-slate-50 border border-slate-200/80 text-[#0B1F3A] rounded-tl-sm"
                      )}
                    >
                      <p>{msg.content}</p>
                      {!isUser && (
                        <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">
                            {msg.languageCode}
                          </span>
                          {speakingMessageId === msg.id ? (
                            <button
                              type="button"
                              onClick={stopSpeaking}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                            >
                              <Square className="w-3 h-3 fill-current" />
                              Stop
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                speakText(msg.content, language.bcp47, msg.id)
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              Listen
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="w-8 h-8 rounded-xl bg-slate-200 text-[#0B1F3A] flex items-center justify-center shrink-0 mt-1">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-500 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce [animation-delay:0.3s]" />
                    <span className="ml-1">{t("assistant.thinking")}</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* QUICK TOPIC SUGGESTIONS */}
            <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/70 flex items-center gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => sendMessage(language.sampleQuestion)}
                className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 transition-colors"
              >
                Sample in {language.name}
              </button>
              {[
                "Fever & hydration care",
                "Diabetes daily diet tips",
                "High blood pressure guidance",
                "Child vaccination schedule",
              ].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => sendMessage(topic)}
                  className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-full bg-white text-slate-600 border border-slate-200 hover:border-teal-300 transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* TEXT INPUT BAR */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 sm:p-4 border-t border-slate-200 bg-white flex items-center gap-2.5"
            >
              <input
                type="text"
                dir={language.rtl ? "rtl" : "ltr"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("assistant.inputPlaceholder")}
                className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0B1F3A] to-teal-600 text-white text-sm font-bold disabled:opacity-50 hover:opacity-95 transition-all shrink-0"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">{t("assistant.send")}</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <LanguageSelectorModal
        open={langModalOpen}
        onClose={() => setLangModalOpen(false)}
      />
    </div>
  );
}
