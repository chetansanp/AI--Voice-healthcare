"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getLanguageByCode, type IndianLanguage } from "@/lib/languages";
import { translate, type TranslationKey } from "@/lib/translations";

export type FontScale = "normal" | "large" | "xlarge";

interface AccessibilitySettings {
  fontScale: FontScale;
  autoSpeak: boolean;
  speechRate: number;
  simpleMode: boolean;
}

interface LanguageContextValue {
  language: IndianLanguage;
  languageCode: string;
  setLanguageCode: (code: string) => void;
  t: (key: TranslationKey) => string;
  accessibility: AccessibilitySettings;
  updateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
}

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  fontScale: "normal",
  autoSpeak: true,
  speechRate: 0.95,
  simpleMode: true,
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_LANG_KEY = "medivoice_language";
const STORAGE_A11Y_KEY = "medivoice_a11y";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [languageCode, setLanguageCodeState] = useState<string>("en");
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedLang = window.localStorage.getItem(STORAGE_LANG_KEY);
        if (savedLang) {
          setLanguageCodeState(getLanguageByCode(savedLang).code);
        }
        const savedA11y = window.localStorage.getItem(STORAGE_A11Y_KEY);
        if (savedA11y) {
          setAccessibility((prev) => ({ ...prev, ...JSON.parse(savedA11y) }));
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const language = getLanguageByCode(languageCode);

  useEffect(() => {
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.rtl ? "rtl" : "ltr";
  }, [language]);

  const setLanguageCode = useCallback((code: string) => {
    const resolved = getLanguageByCode(code).code;
    setLanguageCodeState(resolved);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, resolved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateAccessibility = useCallback((patch: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translate(language.code, key),
    [language.code]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        languageCode: language.code,
        setLanguageCode,
        t,
        accessibility,
        updateAccessibility,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
