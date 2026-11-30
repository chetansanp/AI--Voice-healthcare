import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "MediVoice AI — Your Health. Your Language. Your AI Companion.",
  description:
    "India's multilingual AI healthcare companion supporting all 22 Indian Scheduled Languages with voice-first interaction, accessible design, and safety-first medical guidance.",
  keywords: [
    "MediVoice AI",
    "Multilingual Healthcare India",
    "AI Health Companion",
    "22 Indian Languages",
    "Voice Healthcare AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-[#0B1F3A] selection:bg-teal-100 selection:text-[#0B1F3A]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
