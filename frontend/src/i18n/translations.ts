export type Language = 'en' | 'hi';

export interface Translations {
  eyebrow: string;
  greeting: string;
  heroTitle: string;
  heroSubtitle: string;
  placeholders: string[];
  promptMe: string;
  promptProjects: string;
  promptExperience: string;
  promptSkills: string;
  promptContact: string;
  resumeLabel: string;
  skillsSectionTitle: string;
  projectsSectionTitle: string;
  contactsTitle: string;
  technologiesLabel: string;
  linksLabel: string;
  meRoleLine: string;
  meBio: string;
  infoModalTitle: string;
  infoWhatsThisTitle: string;
  infoWhatsThisBody: string;
  infoWhyTitle: string;
  infoWhyBody: string;
  startChatting: string;
  feedbackText: string;
  contactMeLink: string;
  responseTitleProjects: string;
  responseTitleSkills: string;
  responseTitleResume: string;
  responseTitleMe: string;
  responseTitleContact: string;
  themeSwitchTitle: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    eyebrow: "Computer Science · Full-Stack · AI/ML",
    greeting: "Hey, I'm Nawneet Pandey",
    heroTitle: "Building real AI systems",
    heroSubtitle: "Full-stack platforms, voice-based assistants, computer vision, and data-driven products — built with Python, TypeScript and modern web tech.",
    placeholders: [
      "Ask me anything...",
      "Ask me about the AI Micro Expression Analyzer...",
      "What is Nawneet's tech stack?",
      "Tell me about your AI/ML internship...",
      "Tell me about Sportara...",
      "Show me your projects...",
      "How can I contact you?",
      "What are your skills?",
      "Turn on dark mode..."
    ],
    promptMe: "Me",
    promptProjects: "Projects",
    promptExperience: "Experience",
    promptSkills: "Skills",
    promptContact: "Contact",
    resumeLabel: "Professional Experience",
    skillsSectionTitle: "Skills & Expertise",
    projectsSectionTitle: "My Projects",
    contactsTitle: "Contacts",
    technologiesLabel: "Technologies",
    linksLabel: "Links",
    meRoleLine: "AI/ML Enthusiast & CS Undergraduate",
    meBio: "I am a Computer Science undergraduate with a strong interest in Artificial Intelligence, Machine Learning, and Computer Vision. I build full-stack multi-role platforms like Sportara (Next.js, PostgreSQL), real-time AI systems, voice-based applications, and data-driven solutions using Python, TypeScript and modern web technologies. I'm passionate about solving real-world problems through technology.",
    infoModalTitle: "Welcome to AI Portfolio",
    infoWhatsThisTitle: "What's this?",
    infoWhatsThisBody: "I'm so excited to present my brand new AI Portfolio. Whether you're a recruiter, a friend, family member, or just curious, feel free to ask anything you want!",
    infoWhyTitle: "Why?",
    infoWhyBody: "Traditional portfolios can be limiting. They can't adapt to every visitor's specific needs. My portfolio becomes exactly what you're interested in knowing about me and my work.",
    startChatting: "Start Chatting",
    feedbackText: "If you love it, please share it! Feedback is always welcome.",
    contactMeLink: "Contact me.",
    responseTitleProjects: "My Projects",
    responseTitleSkills: "Skills & Expertise",
    responseTitleResume: "Professional Experience",
    responseTitleMe: "About Me",
    responseTitleContact: "Contact",
    themeSwitchTitle: "Theme Switch",
  },
  hi: {
    eyebrow: "कंप्यूटर साइंस · फुल-स्टैक · AI/ML",
    greeting: "नमस्ते, मैं नवनीत पांडे हूं",
    heroTitle: "असली AI सिस्टम बना रहा हूं",
    heroSubtitle: "फुल-स्टैक प्लेटफ़ॉर्म, वॉइस-बेस्ड असिस्टेंट, कंप्यूटर विज़न और डेटा-ड्रिवन प्रोडक्ट्स — Python, TypeScript और आधुनिक वेब तकनीक के साथ बनाए गए।",
    placeholders: [
      "मुझसे कुछ भी पूछें...",
      "AI माइक्रो एक्सप्रेशन एनालाइज़र के बारे में पूछें...",
      "नवनीत की टेक स्टैक क्या है?",
      "अपनी AI/ML इंटर्नशिप के बारे में बताएं...",
      "Sportara के बारे में बताएं...",
      "मुझे अपने प्रोजेक्ट्स दिखाएं...",
      "मैं आपसे कैसे संपर्क कर सकता हूं?",
      "आपके स्किल्स क्या हैं?",
      "डार्क मोड ऑन करें..."
    ],
    promptMe: "मेरे बारे में",
    promptProjects: "प्रोजेक्ट्स",
    promptExperience: "अनुभव",
    promptSkills: "स्किल्स",
    promptContact: "संपर्क",
    resumeLabel: "प्रोफेशनल अनुभव",
    skillsSectionTitle: "स्किल्स और विशेषज्ञता",
    projectsSectionTitle: "मेरे प्रोजेक्ट्स",
    contactsTitle: "संपर्क करें",
    technologiesLabel: "तकनीकें",
    linksLabel: "लिंक्स",
    meRoleLine: "AI/ML उत्साही और CS अंडरग्रेजुएट",
    meBio: "मैं एक कंप्यूटर साइंस अंडरग्रेजुएट हूं जिसकी आर्टिफिशियल इंटेलिजेंस, मशीन लर्निंग और कंप्यूटर विज़न में गहरी रुचि है। मैं Sportara (Next.js, PostgreSQL) जैसे फुल-स्टैक मल्टी-रोल प्लेटफ़ॉर्म, Python और TypeScript व आधुनिक वेब तकनीकों का उपयोग करके रियल-टाइम AI सिस्टम, वॉइस-बेस्ड एप्लिकेशन और डेटा-ड्रिवन समाधान बनाता हूं। मुझे तकनीक के माध्यम से वास्तविक समस्याओं को हल करने का जुनून है।",
    infoModalTitle: "AI पोर्टफोलियो में आपका स्वागत है",
    infoWhatsThisTitle: "यह क्या है?",
    infoWhatsThisBody: "मुझे अपना बिल्कुल नया AI पोर्टफोलियो पेश करते हुए बहुत खुशी हो रही है। चाहे आप रिक्रूटर हों, दोस्त हों, परिवार के सदस्य हों, या बस जिज्ञासु हों, बेझिझक कुछ भी पूछें!",
    infoWhyTitle: "क्यों?",
    infoWhyBody: "पारंपरिक पोर्टफोलियो सीमित हो सकते हैं। वे हर विज़िटर की खास ज़रूरतों के हिसाब से नहीं ढल सकते। मेरा पोर्टफोलियो बिल्कुल वही बन जाता है जो आप मेरे और मेरे काम के बारे में जानना चाहते हैं।",
    startChatting: "चैट शुरू करें",
    feedbackText: "अगर आपको यह पसंद आया, तो कृपया इसे शेयर करें! फीडबैक का हमेशा स्वागत है।",
    contactMeLink: "मुझसे संपर्क करें।",
    responseTitleProjects: "मेरे प्रोजेक्ट्स",
    responseTitleSkills: "स्किल्स और विशेषज्ञता",
    responseTitleResume: "प्रोफेशनल अनुभव",
    responseTitleMe: "मेरे बारे में",
    responseTitleContact: "संपर्क",
    themeSwitchTitle: "थीम बदली गई",
  }
};
