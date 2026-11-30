const EMERGENCY_PATTERNS: RegExp[] = [
  /chest\s*pain/i,
  /heart\s*attack/i,
  /can'?t\s*breathe/i,
  /difficulty\s*breathing/i,
  /shortness\s*of\s*breath/i,
  /unconscious/i,
  /fainted/i,
  /seizure/i,
  /stroke/i,
  /paralysis/i,
  /severe\s*bleeding/i,
  /heavy\s*bleeding/i,
  /suicid/i,
  /poison/i,
  /overdose/i,
  // Hindi & common Devanagari emergency keywords
  /सीने\s*में\s*दर्द/,
  /सांस\s*लेने\s*में/,
  /बेहोश/,
  /दिल\s*का\s*दौरा/,
  /खून\s*बह/,
  // Bengali
  /বুকে\s*ব্যথা/,
  /শ্বাসকষ্ট/,
  // Tamil
  /நெஞ்சு\s*வலி/,
  /மூச்சு/,
  // Telugu
  /ఛాతీ\s*నొప్పి/,
  /శ్వాస/,
];

export interface EmergencyCheckResult {
  isEmergency: boolean;
  matchedSignal: string | null;
}

export function detectEmergencySignals(text: string): EmergencyCheckResult {
  for (const pattern of EMERGENCY_PATTERNS) {
    const match = text.match(pattern);
    if (match) {
      return {
        isEmergency: true,
        matchedSignal: match[0],
      };
    }
  }
  return { isEmergency: false, matchedSignal: null };
}
