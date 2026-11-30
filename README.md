# MediVoice AI

**"Your Health. Your Language. Your AI Companion."**

MediVoice AI is a multilingual, voice-first AI healthcare information platform built for India, supporting all **22 Indian Scheduled Languages** with accessible design, honest browser speech capability detection, RTL support (Kashmiri & Sindhi), and safety-first medical guardrails.

## Tech Stack

- **Frontend:** Next.js App Router, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Recharts
- **Backend:** Next.js API Routes (`/api/chat`, `/api/health`), Anthropic Claude API (`@anthropic-ai/sdk`), Supabase (`@supabase/supabase-js`)
- **Voice:** Web Speech API (`SpeechRecognition` & `SpeechSynthesis`) with automatic text fallbacks

## Local Development

```bash
npm install
cp .env.example .env.local
# Add ANTHROPIC_API_KEY in .env.local for live Claude responses (or leave blank for Demo AI Mode)
npm run dev
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add environment variables (`ANTHROPIC_API_KEY`, and optionally `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4. Deploy.
