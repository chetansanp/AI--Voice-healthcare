import { NextResponse } from "next/server";
import { INDIAN_LANGUAGES } from "@/lib/languages";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "MediVoice AI",
    supportedLanguages: INDIAN_LANGUAGES.length,
    claudeConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
    supabaseConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
    timestamp: new Date().toISOString(),
  });
}
