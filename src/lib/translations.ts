export type TranslationKey =
  | "nav.home"
  | "nav.features"
  | "nav.howItWorks"
  | "nav.languages"
  | "nav.about"
  | "nav.dashboard"
  | "nav.login"
  | "nav.getStarted"
  | "hero.badge"
  | "hero.headline"
  | "hero.subheadline"
  | "hero.primaryCta"
  | "hero.secondaryCta"
  | "assistant.title"
  | "assistant.subtitle"
  | "assistant.micTap"
  | "assistant.listening"
  | "assistant.thinking"
  | "assistant.speaking"
  | "assistant.inputPlaceholder"
  | "assistant.send"
  | "assistant.clearChat"
  | "assistant.autoSpeak"
  | "assistant.elderMode"
  | "assistant.simpleMode"
  | "assistant.disclaimer"
  | "assistant.emergencyTitle"
  | "assistant.emergencyBody"
  | "assistant.switchLanguageNote"
  | "assistant.sttUnsupported"
  | "common.searchLanguages"
  | "common.selectLanguage";

type TranslationDict = Record<TranslationKey, string>;

export const EN_TRANSLATIONS: TranslationDict = {
  "nav.home": "Home",
  "nav.features": "Features",
  "nav.howItWorks": "How It Works",
  "nav.languages": "Languages",
  "nav.about": "About",
  "nav.dashboard": "Insights",
  "nav.login": "Login",
  "nav.getStarted": "Get Started",
  "hero.badge": "22 Indian Scheduled Languages • Voice-First Healthcare AI",
  "hero.headline": "Healthcare Has No Language Barrier.",
  "hero.subheadline":
    "Meet your multilingual AI healthcare companion. Ask health questions naturally through voice or text in your preferred Indian language.",
  "hero.primaryCta": "Talk to MediVoice AI",
  "hero.secondaryCta": "Explore Platform",
  "assistant.title": "MediVoice AI Companion",
  "assistant.subtitle": "Speak or type naturally in your preferred language",
  "assistant.micTap": "Tap microphone to speak",
  "assistant.listening": "Listening... Speak naturally",
  "assistant.thinking": "Analyzing your question safely...",
  "assistant.speaking": "Speaking response...",
  "assistant.inputPlaceholder": "Type your health question here...",
  "assistant.send": "Send",
  "assistant.clearChat": "New Chat",
  "assistant.autoSpeak": "Auto-Speak",
  "assistant.elderMode": "Large Text",
  "assistant.simpleMode": "Simple Words",
  "assistant.disclaimer":
    "General health information only — not a substitute for professional medical diagnosis or emergency care.",
  "assistant.emergencyTitle": "Possible Medical Emergency Detected",
  "assistant.emergencyBody":
    "If you or someone nearby is experiencing severe chest pain, trouble breathing, stroke signs, or heavy bleeding, call 108 or 112 immediately or visit the nearest hospital.",
  "assistant.switchLanguageNote": "Switched language — conversation context preserved.",
  "assistant.sttUnsupported":
    "Browser voice input is unavailable for this language. Please type below — MediVoice AI still understands and replies in your language.",
  "common.searchLanguages": "Search 22 Indian languages...",
  "common.selectLanguage": "Select Language",
};

const TRANSLATIONS: Record<string, Partial<TranslationDict>> = {
  en: EN_TRANSLATIONS,
  hi: {
    "nav.home": "होम",
    "nav.features": "विशेषताएँ",
    "nav.howItWorks": "यह कैसे काम करता है",
    "nav.languages": "भाषाएँ",
    "nav.about": "हमारे बारे में",
    "nav.dashboard": "विश्लेषण",
    "nav.login": "लॉगिन",
    "nav.getStarted": "शुरू करें",
    "hero.badge": "22 भारतीय अनुसूचित भाषाएँ • आवाज़-आधारित स्वास्थ्य एआई",
    "hero.headline": "स्वास्थ्य सेवा में भाषा की कोई बाधा नहीं।",
    "hero.subheadline":
      "अपने बहुभाषी एआई स्वास्थ्य साथी से मिलें। अपनी पसंदीदा भारतीय भाषा में बोलकर या लिखकर स्वास्थ्य संबंधी सवाल पूछें।",
    "hero.primaryCta": "मेडीवॉइस एआई से बात करें",
    "hero.secondaryCta": "प्लेटफ़ॉर्म देखें",
    "assistant.title": "मेडीवॉइस एआई साथी",
    "assistant.subtitle": "अपनी पसंदीदा भाषा में स्वाभाविक रूप से बोलें या लिखें",
    "assistant.micTap": "बोलने के लिए माइक दबाएँ",
    "assistant.listening": "सुन रहा हूँ... आराम से बोलें",
    "assistant.thinking": "आपका प्रश्न सुरक्षित रूप से समझा जा रहा है...",
    "assistant.speaking": "जवाब सुनाया जा रहा है...",
    "assistant.inputPlaceholder": "यहाँ अपना स्वास्थ्य प्रश्न लिखें...",
    "assistant.send": "भेजें",
    "assistant.clearChat": "नई बातचीत",
    "assistant.autoSpeak": "स्वतः बोलें",
    "assistant.elderMode": "बड़ा अक्षर",
    "assistant.simpleMode": "सरल भाषा",
    "assistant.disclaimer":
      "यह केवल सामान्य स्वास्थ्य जानकारी है — डॉक्टर की सलाह या आपातकालीन चिकित्सा का विकल्प नहीं है।",
    "assistant.emergencyTitle": "संभावित चिकित्सा आपातकाल",
    "assistant.emergencyBody":
      "यदि सीने में तेज दर्द, सांस लेने में कठिनाई, या गंभीर लक्षण हों, तो तुरंत 108 या 112 पर कॉल करें या नजदीकी अस्पताल जाएँ।",
    "common.searchLanguages": "22 भारतीय भाषाएँ खोजें...",
    "common.selectLanguage": "भाषा चुनें",
  },
  bn: {
    "nav.home": "হোম",
    "nav.features": "বৈশিষ্ট্য",
    "nav.howItWorks": "কীভাবে কাজ করে",
    "nav.languages": "ভাষাসমূহ",
    "nav.about": "আমাদের সম্পর্কে",
    "nav.login": "লগইন",
    "nav.getStarted": "শুরু করুন",
    "hero.headline": "স্বাস্থ্যসেবায় ভাষার কোনো বাধা নেই।",
    "hero.primaryCta": "মেডিভয়েস এআই-এর সাথে কথা বলুন",
    "assistant.micTap": "কথা বলতে মাইক্রোফোন চাপুন",
    "assistant.listening": "শুনছি... স্বাভাবিকভাবে বলুন",
    "assistant.inputPlaceholder": "আপনার স্বাস্থ্য প্রশ্ন এখানে লিখুন...",
    "assistant.send": "পাঠান",
    "common.selectLanguage": "ভাষা নির্বাচন করুন",
  },
  ta: {
    "nav.home": "முகப்பு",
    "nav.features": "அம்சங்கள்",
    "nav.languages": "மொழிகள்",
    "nav.login": "உள்நுழைக",
    "nav.getStarted": "தொடங்குங்கள்",
    "hero.headline": "மருத்துவ தகவலுக்கு மொழி தடையல்ல.",
    "hero.primaryCta": "மெடிவாய்ஸ் ஏஐ-யுடன் பேசுங்கள்",
    "assistant.micTap": "பேச மைக்ரோஃபோனைத் தட்டவும்",
    "assistant.listening": "கேட்கிறது... இயல்பாகப் பேசுங்கள்",
    "assistant.inputPlaceholder": "உங்கள் உடல்நலக் கேள்வியை இங்கே தட்டச்சு செய்யவும்...",
    "assistant.send": "அனுப்பு",
    "common.selectLanguage": "மொழியைத் தேர்ந்தெடுக்கவும்",
  },
  te: {
    "nav.home": "హోమ్",
    "nav.features": "ఫీచర్లు",
    "nav.languages": "భాషలు",
    "nav.login": "లాగిన్",
    "nav.getStarted": "ప్రారంభించండి",
    "hero.headline": "ఆరోగ్య సమాచారానికి భాషా అడ్డుగోడ లేదు.",
    "hero.primaryCta": "మెడివాయిస్ ఏఐతో మాట్లాడండి",
    "assistant.micTap": "మాట్లాడటానికి మైక్ నొక్కండి",
    "assistant.inputPlaceholder": "మీ ఆరోగ్య ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
    "assistant.send": "పంపండి",
    "common.selectLanguage": "భాషను ఎంచుకోండి",
  },
  mr: {
    "nav.home": "मुख्यपृष्ठ",
    "nav.features": "वैशिष्ट्ये",
    "nav.languages": "भाषा",
    "nav.login": "लॉगिन",
    "nav.getStarted": "सुरू करा",
    "hero.headline": "आरोग्य सेवेत भाषेची कोणतीही अडचण नाही.",
    "hero.primaryCta": "मेडीव्हॉईस एआयशी बोला",
    "assistant.micTap": "बोलण्यासाठी माइक दाबा",
    "assistant.inputPlaceholder": "तुमचा आरोग्याचा प्रश्न येथे लिहा...",
    "assistant.send": "पाठवा",
    "common.selectLanguage": "भाषा निवडा",
  },
  gu: {
    "nav.home": "હોમ",
    "nav.languages": "ભાષાઓ",
    "hero.headline": "આરોગ્ય માહિતીમાં ભાષાનો કોઈ અવરોધ નથી.",
    "hero.primaryCta": "મેડીવોઈસ એઆઈ સાથે વાત કરો",
    "assistant.inputPlaceholder": "તમારો સ્વાસ્થ્ય પ્રશ્ન અહીં લખો...",
    "assistant.send": "મોકલો",
    "common.selectLanguage": "ભાષા પસંદ કરો",
  },
  kn: {
    "nav.home": "ಮುಖಪುಟ",
    "nav.languages": "ಭಾಷೆಗಳು",
    "hero.headline": "ಆರೋಗ್ಯ ಸೇವೆಗೆ ಭಾಷೆಯ ತಡೆಯಿಲ್ಲ.",
    "hero.primaryCta": "ಮೆಡಿವಾಯ್ಸ್ ಎಐ ಜೊತೆ ಮಾತನಾಡಿ",
    "assistant.inputPlaceholder": "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
    "assistant.send": "ಕಳುಹಿಸಿ",
    "common.selectLanguage": "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
  },
  ml: {
    "nav.home": "ഹോം",
    "nav.languages": "ഭാഷകൾ",
    "hero.headline": "ആരോഗ്യ പരിചരണത്തിന് ഭാഷ ഒരു തടസ്സമല്ല.",
    "hero.primaryCta": "മെഡിവോയ്സ് എഐയുമായി സംസാരിക്കുക",
    "assistant.inputPlaceholder": "നിങ്ങളുടെ ആരോഗ്യ സംശയം ഇവിടെ ടൈപ്പ് ചെയ്യുക...",
    "assistant.send": "അയയ്ക്കുക",
    "common.selectLanguage": "ഭാഷ തിരഞ്ഞെടുക്കുക",
  },
  pa: {
    "nav.home": "ਹੋਮ",
    "nav.languages": "ਭਾਸ਼ਾਵਾਂ",
    "hero.headline": "ਸਿਹਤ ਸੇਵਾਵਾਂ ਵਿੱਚ ਭਾਸ਼ਾ ਦੀ ਕੋਈ ਰੁਕਾਵਟ ਨਹੀਂ।",
    "hero.primaryCta": "ਮੈਡੀਵੌਇਸ ਏਆਈ ਨਾਲ ਗੱਲ ਕਰੋ",
    "assistant.inputPlaceholder": "ਆਪਣਾ ਸਿਹਤ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ...",
    "assistant.send": "ਭੇਜੋ",
    "common.selectLanguage": "ਭਾਸ਼ਾ ਚੁਣੋ",
  },
  ks: {
    "nav.home": "گھر",
    "nav.languages": "زبانہٕ",
    "hero.headline": "صحتَس منٛز چھَ نہٕ کانہہ زبانی رُکاوٹ۔",
    "hero.primaryCta": "میڈی وائس اے آئی سٟتؠ کَتھ کٔرِو",
    "assistant.inputPlaceholder": "پَنُن صحتُک سوال ییٚتہِ لیکھِو...",
    "assistant.send": "سوزِو",
    "common.selectLanguage": "زبان ژارِو",
  },
  sd: {
    "nav.home": "گھر",
    "nav.languages": "ٻوليون",
    "hero.headline": "صحت جي معلومات ۾ ٻوليءَ جي ڪا به رنڊڪ ناهي.",
    "hero.primaryCta": "ميڊي وائس اي آءِ سان ڳالهايو",
    "assistant.inputPlaceholder": "پنهنجو صحت جو سوال هتي لکو...",
    "assistant.send": "موڪليو",
    "common.selectLanguage": "ٻولي چونڊيو",
  },
};

export function translate(langCode: string, key: TranslationKey): string {
  const dict = TRANSLATIONS[langCode];
  if (dict && dict[key]) {
    return dict[key] as string;
  }
  return EN_TRANSLATIONS[key];
}
