import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getLanguageByCode } from "@/lib/languages";
import { detectEmergencySignals } from "@/lib/medical-safety";

interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: string;
  languageCode?: string;
  history?: ChatHistoryItem[];
  simpleMode?: boolean;
}

function buildSystemPrompt(languageName: string, nativeName: string, script: string, simpleMode: boolean): string {
  return `You are MediVoice AI, India's empathetic, multilingual AI healthcare companion.
Your mission is to make general healthcare information accessible to every person across India in their preferred language.

CRITICAL LANGUAGE INSTRUCTIONS:
- You MUST reply in ${languageName} (${nativeName}, ${script} script).
- Even if earlier messages in the conversation history were in a different language, seamlessly preserve the conversation context and respond NOW in ${languageName} (${nativeName}).
- ${simpleMode ? "Use very simple, everyday words suitable for elderly users, rural communities, and people with limited medical literacy. Avoid complex medical jargon; if a medical term is needed, explain it gently." : "Use clear, accessible medical explanations with practical guidance."}
- Keep your response concise, warm, and well-structured for both reading and voice playback (short paragraphs and clear bullet points).

SAFETY & CLINICAL GUARDRAILS:
- You provide general healthcare information and education ONLY — NEVER diagnose conditions, prescribe medications, or replace a licensed doctor.
- If the user describes potential emergency symptoms (chest pain, difficulty breathing, stroke signs, severe bleeding, unconsciousness, poisoning), urge them to call 108 or 112 (India emergency services) or go to the nearest hospital immediately.
- Structure helpful responses naturally with:
  1. Direct, empathetic answer
  2. Safe, practical home-care or lifestyle steps
  3. When to see a doctor
  4. A brief, reassuring medical disclaimer in ${languageName}.`;
}

function buildDemoFallbackReply(
  userMessage: string,
  langCode: string,
  languageName: string,
  nativeName: string,
  isEmergency: boolean
): string {
  if (isEmergency) {
    if (langCode === "hi") {
      return "⚠️ यह लक्षण गंभीर हो सकते हैं। कृपया तुरंत 108 या 112 पर कॉल करें या नजदीकी अस्पताल के इमरजेंसी विभाग में जाएँ। अकेले न रहें और तुरंत डॉक्टर से मिलें।";
    }
    return `⚠️ **Urgent Safety Notice (${languageName}):** The symptoms you mentioned may require immediate medical attention. Please call **108** or **112** right away or visit the nearest hospital emergency room.\n\n*MediVoice AI provides general health information only and cannot handle emergencies.*`;
  }

  const lower = userMessage.toLowerCase();

  if (langCode === "hi") {
    if (lower.includes("बुखार") || lower.includes("fever") || lower.includes("सिरदर्द")) {
      return `मैं आपकी मदद के लिए यहाँ हूँ। हल्के बुखार या सिरदर्द में ये सामान्य कदम मददगार हो सकते हैं:\n\n• **आराम और पानी:** पर्याप्त आराम करें और गुनगुना पानी, नींबू पानी या ओआरएस (ORS) पिएँ।\n• **ठंडी पट्टी:** माथे पर साफ, हल्के गीले कपड़े की पट्टी रखें।\n• **डॉक्टर से कब मिलें:** यदि बुखार 102°F से ऊपर जाए, 3 दिन से अधिक रहे, या सांस लेने में तकलीफ हो, तो तुरंत डॉक्टर से संपर्क करें।\n\n*नोट: यह केवल सामान्य स्वास्थ्य जानकारी है, डॉक्टर की सलाह का विकल्प नहीं है।*`;
    }
    return `आपके प्रश्न के लिए धन्यवाद। आपकी पसंदीदा भाषा **हिन्दी** में मैं यह सामान्य जानकारी साझा कर रहा हूँ:\n\n• अपने लक्षणों की अवधि और तीव्रता पर ध्यान दें।\n• पर्याप्त पानी पिएँ, हल्का और पौष्टिक भोजन लें, और पूरा आराम करें।\n• बिना डॉक्टर की सलाह के कोई भी नई दवा शुरू न करें।\n• यदि लक्षण बढ़ें या 2–3 दिनों में सुधार न हो, तो नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC) या डॉक्टर से मिलें।\n\n*(डेमो मोड: लाइव Anthropic Claude API कुंजी जोड़ने पर आपको और अधिक विस्तृत उत्तर मिलेंगे।)*`;
  }

  if (langCode === "bn") {
    return `আপনার প্রশ্নের জন্য ধন্যবাদ। **বাংলা** ভাষায় সাধারণ স্বাস্থ্য পরামর্শ:\n\n• পর্যাপ্ত বিশ্রাম নিন এবং পরিষ্কার জল বা ওআরএস (ORS) পান করুন।\n• লক্ষণগুলো ২-৩ দিনের বেশি থাকলে বা তীব্র হলে নিকটস্থ চিকিৎসক বা স্বাস্থ্যকেন্দ্রে পরামর্শ নিন।\n• চিকিৎসকের পরামর্শ ছাড়া কোনো ওষুধ খাবেন না।\n\n*দ্রষ্টব্য: এটি শুধুমাত্র সাধারণ স্বাস্থ্য তথ্য, চিকিৎসকের পরামর্শের বিকল্প নয়।*`;
  }

  if (langCode === "ta") {
    return `உங்கள் கேள்விக்கு நன்றி. **தமிழ்** மொழியில் பொதுவான உடல்நல வழிகாட்டுதல்:\n\n• போதிய ஓய்வு எடுத்துக்கொண்டு, சுத்தமான தண்ணீர் அல்லது ORS பானம் குடிக்கவும்.\n• அறிகுறிகள் 2-3 நாட்களுக்கு மேல் நீடித்தால் அருகிலுள்ள மருத்துவரை அணுகவும்.\n• மருத்துவரின் ஆலோசனையின்றி எந்த மருந்தையும் எடுத்துக்கொள்ள வேண்டாம்.\n\n*குறிப்பு: இது பொதுவான உடல்நலத் தகவல் மட்டுமே; மருத்துவ ஆலோசனைக்கு மாற்றல்ல.*`;
  }

  if (langCode === "te") {
    return `మీ ప్రశ్నకు ధన్యవాదాలు. **తెలుగు**లో సాధారణ ఆరోగ్య సమాచారం:\n\n• తగినంత విశ్రాంతి తీసుకోండి మరియు శుభ్రమైన నీరు లేదా ORS ద్రావణం త్రాగండి.\n• లక్షణాలు 2-3 రోజులకు మించి ఉంటే లేదా ఎక్కువైతే దగ్గరలోని డాక్టర్‌ను సంప్రదించండి.\n• డాక్టర్ సలహా లేకుండా సొంతంగా మందులు వాడకండి.\n\n*గమనిక: ఇది సాధారణ ఆరోగ్య సమాచారం మాత్రమే, వైద్యుల సలహాకు ప్రత్యామ్నాయం కాదు.*`;
  }

  if (langCode === "mr") {
    return `तुमच्या प्रश्नाबद्दल धन्यवाद. **मराठी**मध्ये सामान्य आरोग्य माहिती:\n\n• पुरेशी विश्रांती घ्या आणि भरपूर पाणी किंवा ORS प्या.\n• लक्षणे २-३ दिवसांपेक्षा जास्त काळ राहिल्यास किंवा वाढल्यास जवळच्या डॉक्टरांचा सल्ला घ्या.\n• डॉक्टरांच्या सल्ल्याशिवाय कोणतेही औषध घेऊ नका.\n\n*टीप: ही केवळ सामान्य आरोग्य माहिती आहे, वैद्यकीय सल्ल्याला पर्याय नाही.*`;
  }

  return `Thank you for your question! Here is clear, general health guidance in **${languageName} (${nativeName})**:\n\n• **Stay hydrated & rest:** Drink clean fluids (water, ORS, or warm soup) and give your body time to recover.\n• **Monitor symptoms:** Keep track of how long symptoms last, fever readings, or any new changes.\n• **When to see a doctor:** If symptoms persist beyond 2–3 days, worsen suddenly, or interfere with daily activities, please consult a qualified doctor or visit your nearest Primary Health Centre (PHC).\n\n*Note: MediVoice AI is currently running in Demo Mode (add \`ANTHROPIC_API_KEY\` in \`.env.local\` for live Claude responses). This is general health information only, not a medical diagnosis.*`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json(
        { error: "Please enter or speak a health question." },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long. Please keep it under 2000 characters." },
        { status: 400 }
      );
    }

    const language = getLanguageByCode(body.languageCode);
    const simpleMode = body.simpleMode ?? true;
    const emergency = detectEmergencySignals(message);

    const history = Array.isArray(body.history)
      ? body.history
          .filter(
            (item): item is ChatHistoryItem =>
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string" &&
              item.content.trim().length > 0
          )
          .slice(-10)
      : [];

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      const demoReply = buildDemoFallbackReply(
        message,
        language.code,
        language.name,
        language.nativeName,
        emergency.isEmergency
      );
      return NextResponse.json({
        reply: demoReply,
        languageCode: language.code,
        languageName: language.name,
        isEmergency: emergency.isEmergency,
        matchedSignal: emergency.matchedSignal,
        provider: "demo",
      });
    }

    const anthropic = new Anthropic({ apiKey });
    const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514";

    const response = await anthropic.messages.create({
      model,
      max_tokens: 900,
      system: buildSystemPrompt(
        language.name,
        language.nativeName,
        language.script,
        simpleMode
      ),
      messages: [
        ...history.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        {
          role: "user",
          content: message,
        },
      ],
    });

    const textBlock = response.content.find((block) => block.type === "text");
    const reply =
      textBlock && textBlock.type === "text"
        ? textBlock.text
        : "I could not generate a response right now. Please try again.";

    return NextResponse.json({
      reply,
      languageCode: language.code,
      languageName: language.name,
      isEmergency: emergency.isEmergency,
      matchedSignal: emergency.matchedSignal,
      provider: "claude",
      model,
    });
  } catch (error) {
    console.error("MediVoice /api/chat error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to process your health query right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
