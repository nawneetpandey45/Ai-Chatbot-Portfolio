import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Info, Briefcase, Code2, UserPlus, User, FileText, X, ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, type MotionValue } from 'framer-motion';
import { projectsData, type Project } from './data/projects';
import { skillsData } from './data/skills';
import FluidCursor from './components/FluidCursor';
import ExperienceTimeline from './components/ExperienceTimeline';
import { useTypewriterPlaceholder } from './hooks/useTypewriterPlaceholder';
import { useLanguage } from './i18n/LanguageContext';
import type { Language } from './i18n/translations';

type ViewState = 'landing' | 'chat';

interface ChatMessage {
  id: string;
  query: string;
  type: 'projects' | 'skills' | 'resume' | 'general' | 'me' | 'contact';
  title: string;
  ai_text?: string;
}

function MemojiAvatar({ type, className = "" }: { type: 'landing' | 'chat'; className?: string }) {
  const [hasError, setHasError] = useState(false);
  
  const fallbackEmoji = type === 'landing' ? '🙋🏽‍♂️' : '👨🏽‍💻';
  const imgSrc = '/assets/me/nawneet.jpg';
  
  if (hasError) {
    return <span className={`${className} flex items-center justify-center`}>{fallbackEmoji}</span>;
  }
  
  return (
    <img 
      src={imgSrc} 
      alt="Nawneet Pandey" 
      className={`${className} object-cover rounded-full`}
      onError={() => setHasError(true)}
    />
  );
}

function ProfileImage({ className = "" }: { className?: string }) {
  const [hasError, setHasError] = useState(false);
  
  if (hasError) {
    return (
      <img 
        src="https://ui-avatars.com/api/?name=Nawneet+Pandey&size=256&background=f1f5f9&color=334155" 
        alt="Nawneet Pandey" 
        className={className} 
      />
    );
  }
  
  return (
    <img 
      src="/assets/me/nawneet.jpg" 
      alt="Nawneet Pandey" 
      className={className}
      onError={() => setHasError(true)}
    />
  );
}

interface ProjectImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
}

function ProjectImage({ src, fallbackSrc, alt, className = "" }: ProjectImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  
  React.useEffect(() => {
    setImgSrc(src);
  }, [src]);
  
  return (
    <img 
      src={imgSrc} 
      alt={alt} 
      className={className}
      onError={() => {
        if (fallbackSrc && imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}

interface StreamingTextProps {
  text: string;
  speed?: number;
  renderText: (t: string) => React.ReactNode;
}

function StreamingText({ text, speed = 8, renderText }: StreamingTextProps) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    if (!text) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex++;
      setDisplayedText(text.slice(0, currentIndex));
      if (currentIndex >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <>{renderText(displayedText)}</>;
}

function getLocalPortfolioReply(query: string): { intent: ChatMessage['type']; ai_text: string } {
  const q = query.toLowerCase();

  if (q.includes('contact') || q.includes('email') || q.includes('linkedin') || q.includes('github')) {
    return {
      intent: 'contact',
      ai_text: "You can reach Nawneet through the contact info above. Feel free to message him anytime."
    };
  }

  if (q.includes('education') || q.includes('university') || q.includes('study') || q.includes('studied') || q.includes('learn') || q.includes('college') || q.includes('school') || q.includes('degree') || q.includes('jindal')) {
    return {
      intent: 'general',
      ai_text: "Nawneet is pursuing a Bachelor of Technology in Computer Science and Engineering at O.P. Jindal University, Raigarh, Chhattisgarh (currently in 8th semester, 2023-2027). He completed his higher secondary at Ms College Mairwa and matriculation at UHS Mathiya, both in Siwan, Bihar."
    };
  }

  if (q.includes('project') || q.includes('portfolio') || q.includes('jarvish') || q.includes('doctor') || q.includes('expression') || q.includes('ecommerce') || q.includes('e-commerce') || q.includes('aura') || q.includes('sportara') || q.includes('sports')) {
    return {
      intent: 'projects',
      ai_text: "I have loaded Nawneet's project portfolio above, led by Sportara, a 6-role sports platform, along with AI voice systems, computer vision, healthcare AI, and web development work."
    };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('technology') || q.includes('python') || q.includes('machine learning') || q.includes('computer vision')) {
    return {
      intent: 'skills',
      ai_text: "Nawneet's core strengths are Python and TypeScript, full-stack development with Next.js, React, Node.js and PostgreSQL, machine learning, computer vision, and LLMs with prompt engineering."
    };
  }

  if (q.includes('experience') || q.includes('resume') || q.includes('work') || q.includes('job') || q.includes('intern') || q.includes('amibba')) {
    return {
      intent: 'resume',
      ai_text: "I have displayed Nawneet's professional journey above, covering his AI/ML internship and freelance web and AI development work."
    };
  }

  if (q.includes('about') || q.includes('yourself') || q.includes('who are you') || q.includes('nawneet')) {
    return {
      intent: 'me',
      ai_text: "You can see a quick summary of Nawneet's background above. Ask about his AI projects, technical skills, or experience."
    };
  }

  return {
    intent: 'general',
    ai_text: "I can help you explore Nawneet Pandey's AI/ML profile, projects, skills, experience, education, and contact details."
  };
}

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('landing');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      document.body.classList.add('light');
    }
  }, [theme]);

  const handleQuery = async (query: string, typeHint: string = 'general') => {
    if (viewState === 'landing') {
      setViewState('chat');
    }

    const normalizedQuery = query.toLowerCase().trim();
    const isDarkOrder = normalizedQuery.includes('dark mode') || normalizedQuery.includes('enable dark') || normalizedQuery.includes('turn on dark') || normalizedQuery.includes('go dark');
    const isLightOrder = normalizedQuery.includes('light mode') || normalizedQuery.includes('enable light') || normalizedQuery.includes('turn on light') || normalizedQuery.includes('go light');

    if (isDarkOrder || isLightOrder) {
      setIsTyping(true);
      const targetTheme = isDarkOrder ? 'dark' : 'light';
      setTheme(targetTheme);
      
      const userMsg: ChatMessage = { 
        id: Date.now().toString(), 
        query, 
        type: 'general', 
        title: "Query" 
      };
      setChatHistory(prev => [...prev, userMsg]);
      setActiveIndex(chatHistory.length);

      setTimeout(() => {
        const aiMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          query: query,
          type: 'general',
          title: t.themeSwitchTitle,
          ai_text: `Sure! I have switched the portfolio theme to ${targetTheme} mode.`
        };
        setChatHistory(prev => [...prev, aiMsg]);
        setActiveIndex(chatHistory.length + 1);
        setIsTyping(false);
      }, 1000);
      return;
    }
    
    setIsTyping(true);
    const userMsg: ChatMessage = { 
      id: Date.now().toString(), 
      query, 
      type: typeHint as any, 
      title: "Query" 
    };
    
    setChatHistory(prev => [...prev, userMsg]);
    setActiveIndex(chatHistory.length);
    
    try {
      // Enforce a minimum 1.5s typing animation for a realistic feel
      const minDelayPromise = new Promise(resolve => setTimeout(resolve, 1500));
      
      const historyPayload = chatHistory.flatMap(msg => {
        const msgs = [{ role: 'user', content: msg.query }];
        if (msg.ai_text) {
          msgs.push({ role: 'assistant', content: msg.ai_text });
        }
        return msgs;
      });

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const responsePromise = fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, history: historyPayload })
      });
      
      const [response] = await Promise.all([responsePromise, minDelayPromise]);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      let responseTitle = "Response";
      if (data.intent === 'projects') responseTitle = t.responseTitleProjects;
      if (data.intent === 'skills') responseTitle = t.responseTitleSkills;
      if (data.intent === 'resume') responseTitle = t.responseTitleResume;
      if (data.intent === 'me') responseTitle = t.responseTitleMe;
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        query: query,
        type: data.intent || 'general',
        title: responseTitle,
        ai_text: data.ai_text
      };
      
      setChatHistory(prev => [...prev, aiMsg]);
      setActiveIndex(chatHistory.length + 1);
    } catch (error) {
      console.error("Failed to fetch AI response", error);
      const fallback = getLocalPortfolioReply(query);
      let responseTitle = "Response";
      if (fallback.intent === 'projects') responseTitle = t.responseTitleProjects;
      if (fallback.intent === 'skills') responseTitle = t.responseTitleSkills;
      if (fallback.intent === 'resume') responseTitle = t.responseTitleResume;
      if (fallback.intent === 'me') responseTitle = t.responseTitleMe;
      if (fallback.intent === 'contact') responseTitle = t.responseTitleContact;

      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        query: query,
        type: fallback.intent,
        title: responseTitle,
        ai_text: fallback.ai_text
      };
      setChatHistory(prev => [...prev, errorMsg]);
      setActiveIndex(chatHistory.length + 1);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={`min-h-screen relative flex flex-col font-sans transition-colors duration-500 ${
      theme === 'dark' 
        ? 'bg-black text-slate-100' 
        : viewState === 'chat' ? 'bg-white text-slate-800' : 'bg-[#FDFDFD] text-slate-800'
    }`}>
      
      <AnimatePresence>
        {viewState === 'landing' && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
            className="fixed inset-0 z-0 pointer-events-none"
          >
            {/* Fine dot-grid, subtle and professional instead of blurry color blobs */}
            <div 
              className={`absolute inset-0 transition-opacity duration-500 ${theme === 'dark' ? 'opacity-[0.25]' : 'opacity-[0.5]'}`}
              style={{
                backgroundImage: theme === 'dark' 
                  ? 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)' 
                  : 'radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)',
                backgroundSize: '28px 28px'
              }}
            />
            {/* Single restrained accent glow, top-right */}
            <div className={`absolute top-[-15%] right-[-10%] w-[45%] h-[45%] rounded-full blur-[140px] transition-colors duration-500 ${theme === 'dark' ? 'bg-emerald-900/15' : 'bg-emerald-200/35'}`} />

            {/* Small monospace signature line, bottom center */}
            <div className={`absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 font-mono text-[11px] sm:text-xs tracking-widest uppercase select-none transition-colors duration-500 ${
              theme === 'dark' ? 'text-zinc-700' : 'text-slate-400'
            }`}>
              <span className="text-emerald-500/70">const</span> focus = <span className="text-emerald-500/70">"AI · ML · Computer Vision"</span>;
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 right-0 w-full px-6 pt-6 pb-4 flex justify-between items-start z-40 pointer-events-none">
        <AnimatePresence>
          {viewState === 'chat' && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className={`absolute top-0 left-0 right-0 h-40 -z-10 pointer-events-none transition-colors duration-500 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-b from-black via-black/95 to-transparent' 
                  : 'bg-gradient-to-b from-white via-white/95 to-transparent'
              }`}
            />
          )}
        </AnimatePresence>
        <div className="flex-1">
          <AnimatePresence>
            {viewState === 'landing' && (
              <motion.a 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                href="/Nawneet_Pandey_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 backdrop-blur-xl border shadow-[0_8px_32px_rgba(0,0,0,0.05)] px-5 py-2.5 rounded-full text-sm font-medium transition-all pointer-events-auto ${
                  theme === 'dark' 
                    ? 'bg-zinc-900/30 border-zinc-800/50 hover:bg-zinc-800/50 text-zinc-300' 
                    : 'bg-white/30 border-white/50 hover:bg-white/50 text-slate-700'
                }`}
              >
                <div className="w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center shadow-inner">
                   <FileText className="w-3 h-3 text-white" />
                </div>
                Resume <ArrowRight className="w-3 h-3 ml-1 opacity-70" />
              </motion.a>
            )}
          </AnimatePresence>
        </div>

        <div className="flex-1 flex justify-center pointer-events-auto">
          <AnimatePresence>
            {viewState === 'chat' && (
              <motion.button 
                onClick={() => setViewState('landing')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
                className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-4xl md:text-5xl cursor-pointer bg-transparent border-0 outline-none select-none"
              >
                <MemojiAvatar type="chat" className="w-full h-full" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        
        <div className="flex-1 flex justify-end items-center gap-2.5 pointer-events-auto">
          <button
            onClick={() => setLanguage((language === 'en' ? 'hi' : 'en') as Language)}
            className={`px-3 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors border border-transparent backdrop-blur-xl cursor-pointer ${
              theme === 'dark'
                ? 'hover:bg-white/5 hover:border-zinc-800 text-zinc-300'
                : 'hover:bg-black/5 hover:border-slate-200 text-slate-600'
            }`}
            title="Switch language"
          >
            {language === 'en' ? 'हिंदी' : 'EN'}
          </button>
          <button 
            onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
            className={`p-2.5 rounded-full transition-colors border border-transparent backdrop-blur-xl cursor-pointer ${
              theme === 'dark' 
                ? 'hover:bg-white/5 hover:border-zinc-800 text-amber-400' 
                : 'hover:bg-black/5 hover:border-slate-200 text-slate-655'
            }`}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className={`p-2.5 rounded-full transition-colors border border-transparent backdrop-blur-xl cursor-pointer ${
              theme === 'dark' 
                ? 'hover:bg-white/5 hover:border-zinc-800 text-zinc-400' 
                : 'hover:bg-black/5 hover:border-slate-200 text-slate-600'
            }`}
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center w-full z-10 relative">
        <AnimatePresence mode="wait">
          {viewState === 'landing' ? (
            <LandingView key="landing" onQuery={handleQuery} theme={theme} />
          ) : (
            <ChatView 
              key="chat" 
              history={chatHistory} 
              activeIndex={activeIndex} 
              setActiveIndex={setActiveIndex} 
              onQuery={handleQuery}
              isTyping={isTyping}
              onSelectProject={setSelectedProject}
              theme={theme}
            />
          )}
        </AnimatePresence>
      </main>
      
      <InfoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onContactClick={() => {
          setIsModalOpen(false);
          handleQuery("How can I contact you?", 'general');
        }}
        theme={theme} 
      />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} theme={theme} />
    </div>
  );
}

function LandingView({ onQuery, theme }: { onQuery: (q: string, t: ChatMessage['type']) => void, theme?: string }) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const dynamicPlaceholder = useTypewriterPlaceholder(t.placeholders);
  const isDark = theme === 'dark';

  const handleSubmit = () => {
    onQuery(input, 'general');
  };

  return (
    <>
      <FluidCursor />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center w-full max-w-2xl mt-16 md:mt-20 px-4"
      >
        {/* Terminal window */}
        <div className={`w-full rounded-xl border overflow-hidden shadow-2xl font-mono transition-colors duration-500 ${
          isDark ? 'bg-[#0a0e14] border-zinc-800' : 'bg-white border-slate-200'
        }`}>
          {/* Title bar */}
          <div className={`flex items-center gap-2 px-5 py-3.5 border-b transition-colors duration-500 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className={`ml-3 text-xs tracking-wide ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>nawneet@portfolio: ~</span>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-9 space-y-7">
            <div className="flex items-center gap-5">
              <div className={`relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden border-2 ${isDark ? 'border-zinc-800' : 'border-slate-200'}`}>
                <MemojiAvatar type="landing" className="w-full h-full" />
                <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 bg-emerald-500 ${isDark ? 'border-[#0a0e14]' : 'border-white'}`} />
              </div>
              <div className="min-w-0">
                <p className={`text-xs uppercase tracking-widest mb-2 ${isDark ? 'text-emerald-400/80' : 'text-emerald-600'}`}>{t.eyebrow}</p>
                <p className={`text-base sm:text-lg leading-snug ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>{t.greeting}</p>
              </div>
            </div>

            <div className={`border-t transition-colors duration-500 ${isDark ? 'border-zinc-800/80' : 'border-slate-100'}`} />

            <div className="space-y-2">
              <p className={`text-xs sm:text-sm ${isDark ? 'text-zinc-600' : 'text-slate-400'}`}>
                <span className={isDark ? 'text-emerald-400' : 'text-emerald-600'}>$</span> whoami
              </p>
              <h1 className={`text-2xl sm:text-4xl font-bold tracking-tight leading-tight break-words transition-colors duration-500 ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>
                {t.heroTitle}<span className={`terminal-cursor ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>_</span>
              </h1>
            </div>

            <div className="space-y-2">
              <p className={`text-xs sm:text-sm ${isDark ? 'text-zinc-600' : 'text-slate-400'}`}>
                <span className={isDark ? 'text-emerald-400' : 'text-emerald-600'}>$</span> cat about.md
              </p>
              <p className={`text-sm sm:text-[15px] leading-relaxed transition-colors duration-500 ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
                {t.heroSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Command input */}
        <div className="w-full relative mt-8 mb-8">
          <div className={`absolute left-5 top-1/2 -translate-y-1/2 font-mono text-base select-none ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
            $
          </div>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={dynamicPlaceholder} 
            className={`w-full border shadow-lg rounded-xl py-5 pl-11 pr-16 text-base sm:text-lg font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all placeholder:text-slate-500 ${
              isDark 
                ? 'bg-[#0a0e14] border-zinc-800 text-zinc-100' 
                : 'bg-white border-slate-200 text-slate-855'
            }`}
          />
          <button 
            onClick={handleSubmit}
            className={`absolute right-2.5 top-2.5 bottom-2.5 aspect-square rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isDark ? 'bg-emerald-500 hover:bg-emerald-400 text-black' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <LandingPrompt label={t.promptMe} onClick={() => onQuery("Tell me about yourself.", 'me')} theme={theme} />
          <LandingPrompt label={t.promptProjects} onClick={() => onQuery("Show me your projects.", 'projects')} theme={theme} />
          <LandingPrompt label={t.promptExperience} onClick={() => onQuery("Tell me about your work experience.", 'resume')} theme={theme} />
          <LandingPrompt label={t.promptSkills} onClick={() => onQuery("What are your skills?", 'skills')} theme={theme} />
          <LandingPrompt label={t.promptContact} onClick={() => onQuery("How can I contact you?", 'general')} theme={theme} />
        </div>
      </motion.div>
    </>
  );
}

function LandingPrompt({ label, onClick, theme }: { label: string, onClick: () => void, theme?: string }) {
  const isDark = theme === 'dark';
  return (
    <button 
      onClick={onClick}
      className={`font-mono text-xs sm:text-sm border px-4 py-2 rounded-md transition-all cursor-pointer ${
        isDark 
          ? 'bg-zinc-900/60 border-zinc-800 hover:border-emerald-500/50 hover:text-emerald-400 text-zinc-400' 
          : 'bg-white border-slate-200 hover:border-emerald-500/50 hover:text-emerald-700 text-slate-600'
      }`}
    >
      <span className={isDark ? 'text-zinc-600' : 'text-slate-400'}>--</span>{label.toLowerCase()}
    </button>
  );
}

function ChatView({ 
  history, 
  activeIndex, 
  onQuery, 
  isTyping, 
  onSelectProject,
  theme
}: { 
  history: ChatMessage[], 
  activeIndex: number, 
  setActiveIndex: any, 
  onQuery: any, 
  isTyping: boolean,
  onSelectProject: (p: Project) => void,
  theme?: string
}) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const activeMessage = history[activeIndex];
  const dynamicPlaceholder = useTypewriterPlaceholder(t.placeholders);

  const renderChatText = (text: string) => {
    if (!text) return null;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, index) => {
      if (urlRegex.test(part)) {
        let cleanUrl = part;
        let trailingPunctuation = "";
        const trailingMatch = part.match(/[.,;:!?]+$/);
        if (trailingMatch) {
          cleanUrl = part.slice(0, -trailingMatch[0].length);
          trailingPunctuation = trailingMatch[0];
        }
        return (
          <span key={index}>
            <a 
              href={cleanUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-emerald-600 hover:text-emerald-700 hover:underline break-all font-semibold"
            >
              {cleanUrl}
            </a>
            {trailingPunctuation}
          </span>
        );
      }
      return part;
    });
  };

  const handleSubmit = () => {
    onQuery(input, 'general');
    setInput('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full flex-1 flex flex-col items-center pt-32 pb-6 px-4 relative"
    >
      <div className="w-full max-w-4xl flex-1 flex flex-col relative z-10 pb-40">
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="w-full flex justify-end mb-6"
        >
          <div className="bg-emerald-600 text-white px-5 py-3 rounded-2xl rounded-br-sm shadow-sm text-[15px] font-medium max-w-[85%] leading-relaxed">
            {activeMessage?.query}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isTyping ? (
            <motion.div 
              key="typing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full flex justify-start mb-6"
            >
              <div className={`flex items-center gap-1.5 px-5 py-4 shadow-sm rounded-2xl rounded-bl-sm w-fit transition-colors duration-500 ${
                theme === 'dark' ? 'bg-zinc-900 border border-zinc-800/80' : 'bg-slate-100'
              }`}>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="response"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex flex-col"
            >
              {activeMessage?.type === 'me' && <MeProfile theme={theme} />}
              {activeMessage?.type === 'projects' && <ProjectsCarousel onSelectProject={onSelectProject} theme={theme} />}
              {activeMessage?.type === 'resume' && <ExperienceTimeline />}
              {activeMessage?.type === 'skills' && (
                <SkillsExpertise 
                  onSelectSkill={(skill) => onQuery(`Tell me about your experience with ${skill}.`, 'skills')} 
                  theme={theme}
                />
              )}
              {activeMessage?.type === 'contact' && <ContactCard theme={theme} />}

              {activeMessage?.ai_text ? (
                <div className="w-full flex justify-start mb-6">
                  <div className={`px-6 py-4 rounded-2xl rounded-bl-sm shadow-sm text-[15px] max-w-[85%] leading-relaxed transition-colors duration-500 ${
                    theme === 'dark' 
                      ? 'bg-zinc-900 text-zinc-200 border border-zinc-800/80' 
                      : 'bg-slate-100 text-slate-800 border border-slate-200/50'
                  }`}>
                    <StreamingText key={activeMessage.id} text={activeMessage.ai_text} renderText={renderChatText} />
                  </div>
                </div>
              ) : (
                activeMessage?.type !== 'me' && activeMessage?.type !== 'projects' && activeMessage?.type !== 'resume' && activeMessage?.type !== 'skills' && activeMessage?.type !== 'contact' && (
                  <div className="w-full flex flex-col items-center">
                    <div className="w-full text-left mb-6">
                      <h2 className={`text-3xl font-bold tracking-tight transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-855'}`}>{activeMessage?.title}</h2>
                    </div>
                    
                    <div className={`w-full h-[22rem] rounded-[2rem] border flex flex-col items-center justify-center shadow-sm mb-8 transition-colors duration-500 ${
                      theme === 'dark' ? 'bg-zinc-900/40 border-zinc-800 text-zinc-400' : 'bg-slate-50/50 border-slate-200 text-slate-505'
                    }`}>
                       <Code2 className="w-8 h-8 mb-2 opacity-50" />
                       <span>[ Dynamic &lt;{activeMessage?.type} /&gt; renders here ]</span>
                    </div>
                  </div>
                )
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 flex flex-col items-center z-30"
      >
        <MagnifyingContainer>
          <MagnifyingItem><ChatPrompt icon={<User className="w-3.5 h-3.5 text-teal-600" />} label={t.promptMe} onClick={() => onQuery("Tell me about yourself.", 'me')} theme={theme} /></MagnifyingItem>
          <MagnifyingItem><ChatPrompt icon={<Briefcase className="w-3.5 h-3.5 text-emerald-600" />} label={t.promptProjects} onClick={() => onQuery("Show me your projects.", 'projects')} theme={theme} /></MagnifyingItem>
          <MagnifyingItem><ChatPrompt icon={<FileText className="w-3.5 h-3.5 text-violet-600" />} label={t.promptExperience} onClick={() => onQuery("Tell me about your work experience.", 'resume')} theme={theme} /></MagnifyingItem>
          <MagnifyingItem><ChatPrompt icon={<Code2 className="w-3.5 h-3.5 text-indigo-600" />} label={t.promptSkills} onClick={() => onQuery("What are your skills?", 'skills')} theme={theme} /></MagnifyingItem>
          <MagnifyingItem><ChatPrompt icon={<UserPlus className="w-3.5 h-3.5 text-amber-600" />} label={t.promptContact} onClick={() => onQuery("How can I contact you?", 'general')} theme={theme} /></MagnifyingItem>
        </MagnifyingContainer>

        <div className="w-full relative px-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={dynamicPlaceholder} 
            className={`w-full shadow-[0_8px_32px_rgba(0,0,0,0.06)] border rounded-full py-4 pl-6 pr-14 text-[15px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all placeholder-zinc-400 ${
              theme === 'dark' 
                ? 'bg-zinc-900/60 border-zinc-800/80 text-zinc-100' 
                : 'bg-white border-slate-200/60 text-slate-800'
            }`}
          />
          <button 
            onClick={handleSubmit}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ChatPrompt({ icon, label, onClick, theme }: { icon: React.ReactNode, label: string, onClick: () => void, theme?: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-1.5 backdrop-blur-md border shadow-sm px-4 py-2.5 rounded-full transition-colors text-[13px] font-semibold h-full whitespace-nowrap cursor-pointer ${
        theme === 'dark' 
          ? 'bg-zinc-900/40 border-zinc-800/60 hover:bg-zinc-800/60 text-zinc-300' 
          : 'bg-white/40 border-white/60 hover:bg-white/60 text-slate-700'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function MagnifyingContainer({ children }: { children: React.ReactNode }) {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.div 
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="flex overflow-x-auto md:overflow-x-visible flex-nowrap md:flex-wrap justify-start md:justify-center gap-2 mb-4 h-[46px] md:h-[38px] items-center md:items-end pointer-events-auto w-full max-w-full px-4 md:px-0 no-scrollbar"
    >
      {React.Children.map(children, (child) => 
        React.isValidElement(child) ? React.cloneElement(child as React.ReactElement<{ mouseX?: MotionValue<number> }>, { mouseX }) : child
      )}
    </motion.div>
  );
}

function MagnifyingItem({ children, mouseX }: { children: React.ReactNode, mouseX?: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const fallbackMouseX = useMotionValue(Infinity);
  const distance = useTransform(mouseX || fallbackMouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const scaleTarget = useTransform(distance, [-150, 0, 150], [1, 1.35, 1]);
  const scale = useSpring(scaleTarget, { stiffness: 400, damping: 25 });
  
  const marginTarget = useTransform(distance, [-150, 0, 150], [0, 10, 0]);
  const margin = useSpring(marginTarget, { stiffness: 400, damping: 25 });
  
  const zIndex = useTransform(distance, [-150, 0, 150], [0, 50, 0]);

  return (
    <motion.div 
      ref={ref} 
      style={{ scale, marginLeft: margin, marginRight: margin, zIndex: zIndex as any }} 
      className="origin-bottom h-full relative"
    >
      {children}
    </motion.div>
  );
}

function InfoModal({ isOpen, onClose, onContactClick, theme }: { isOpen: boolean, onClose: () => void, onContactClick: () => void, theme?: string }) {
  const { t } = useLanguage();
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className={`relative w-full max-w-2xl rounded-[2rem] shadow-2xl p-8 md:p-12 overflow-hidden transition-colors duration-500 ${
              theme === 'dark' ? 'bg-zinc-950 text-zinc-100 border border-zinc-800/80' : 'bg-white text-slate-800'
            }`}
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className={`text-3xl font-bold tracking-tight transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-50' : 'text-slate-900'}`}>{t.infoModalTitle}</h2>
              <button 
                onClick={onClose}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  theme === 'dark' ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className={`space-y-6 text-lg leading-relaxed transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-350' : 'text-slate-600'}`}>
              <div>
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>{t.infoWhatsThisTitle}</h3>
                <p>{t.infoWhatsThisBody}</p>
              </div>
              <div>
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>{t.infoWhyTitle}</h3>
                <p>{t.infoWhyBody}</p>
              </div>
            </div>
            
            <div className="mt-10 flex flex-col items-center">
              <button 
                onClick={onClose}
                className={`px-8 py-3.5 rounded-full font-medium hover:scale-105 transition-all mb-6 shadow-md cursor-pointer ${
                  theme === 'dark' ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'
                }`}
              >
                {t.startChatting}
              </button>
              <p className="text-sm text-slate-500">
                {t.feedbackText} <button onClick={onContactClick} className="text-emerald-500 hover:underline cursor-pointer border-0 bg-transparent p-0 font-medium inline">{t.contactMeLink}</button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function MeProfile({ theme }: { theme?: string }) {
  const { t } = useLanguage();
  return (
    <div className="w-full flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
      {/* Photo */}
      <div className={`w-48 h-48 md:w-56 md:h-56 shrink-0 rounded-[2rem] overflow-hidden shadow-sm border transition-colors duration-500 ${
        theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-100 border-slate-200/60'
      }`}>
         <ProfileImage className="w-full h-full object-cover" />
      </div>
      
      {/* Details */}
      <div className="flex-1 flex flex-col text-left">
        <h1 className={`text-4xl font-bold mb-2 transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>Nawneet Pandey</h1>
        <p className={`mb-4 font-medium transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-505'}`}>{t.meRoleLine} <span className="mx-2">-</span> Chhattisgarh, India</p>
        
        <p className={`leading-relaxed mb-6 transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-300' : 'text-slate-700'}`}>
          {t.meBio}
        </p>

        <div className="flex flex-wrap gap-2">
          <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-[13px] font-normal shadow-sm">Machine Learning</span>
          <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-[13px] font-normal shadow-sm">Python</span>
          <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-[13px] font-normal shadow-sm">Computer Vision</span>
        </div>
      </div>
    </div>
  );
}

function ProjectsCarousel({ onSelectProject, theme }: { onSelectProject: (p: Project) => void, theme?: string }) {
  const { t } = useLanguage();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full flex flex-col items-center mb-10 relative">
      <div className="w-full text-left mb-6">
        <h2 className={`text-3xl font-bold tracking-tight transition-colors duration-500 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>{t.projectsSectionTitle}</h2>
      </div>
      
      {/* Carousel Container */}
      <div 
        ref={scrollRef}
        className="w-full flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide no-scrollbar pt-4 pb-6 -mx-4 px-4 sm:mx-0 sm:px-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projectsData.map((project) => (
          <div 
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="shrink-0 w-72 h-96 bg-slate-900 rounded-[2.5rem] p-8 flex flex-col relative overflow-hidden cursor-pointer group snap-center shadow-lg transition-all hover:shadow-xl hover:-translate-y-2"
            style={{ isolation: 'isolate' }}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              <ProjectImage src={project.thumbnail} fallbackSrc={project.fallbackThumbnail} alt={project.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-110 transition-all duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            </div>
            
            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
              <p className="text-white/80 text-sm font-medium mb-1 tracking-wide">{project.category}</p>
              <h3 className="text-white text-3xl font-bold tracking-tight">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="flex w-full items-center justify-end gap-3 mt-2 pr-4 sm:pr-0">
        <button 
          onClick={() => scroll('left')} 
          className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors shadow-sm cursor-pointer ${
            theme === 'dark'
              ? 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-100 border-slate-800/80'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 border-transparent'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={() => scroll('right')} 
          className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors shadow-sm cursor-pointer ${
            theme === 'dark'
              ? 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-100 border-slate-800/80'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 border-transparent'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose, theme }: { project: Project | null, onClose: () => void, theme?: string }) {
  const { t } = useLanguage();
  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 sm:p-6 md:p-8 pt-28 md:pt-32">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`relative w-full max-w-3xl max-h-[calc(100vh-8rem)] md:max-h-[calc(100vh-10rem)] rounded-[2rem] shadow-2xl overflow-y-auto transition-colors duration-500 ${
              theme === 'dark' ? 'bg-zinc-950 text-zinc-100 border border-zinc-800/80' : 'bg-white text-slate-800'
            }`}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className={`absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full transition-colors z-20 cursor-pointer ${
                theme === 'dark' ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400' : 'bg-slate-100 hover:bg-slate-200 text-slate-505'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 md:p-12">
              <p className={`text-sm font-medium mb-2 ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`}>{project.category}</p>
              <h2 className={`text-4xl md:text-5xl font-bold tracking-tight mb-10 transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-50' : 'text-slate-900'}`}>{project.title}</h2>
              
              {/* Description */}
              <div className={`rounded-2xl p-6 md:p-8 mb-10 border transition-colors duration-500 ${
                theme === 'dark' ? 'bg-zinc-900/60 border-zinc-800/70' : 'bg-slate-50 border-slate-100'
              }`}>
                <p className={`leading-relaxed text-[17px] mb-8 transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-300' : 'text-slate-700'}`}>
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{t.technologiesLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <span 
                        key={tech} 
                        className={`px-3 py-1.5 border rounded-md text-sm font-medium shadow-sm transition-colors duration-500 ${
                          theme === 'dark' ? 'bg-zinc-950 border-zinc-800 text-zinc-300' : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="mb-10">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  {t.linksLabel}
                </p>
                <div className="flex flex-col gap-2">
                  {project.links.map(link => (
                    <a 
                      key={link.label} 
                      href={link.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className={`flex items-center justify-between p-4 rounded-xl transition-colors group font-medium border ${
                        theme === 'dark' 
                          ? 'bg-zinc-900/60 hover:bg-zinc-900 border-zinc-800 text-zinc-200' 
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-100 text-slate-800'
                      }`}
                    >
                      {link.label}
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-650 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Screenshots */}
              <div className="w-full flex flex-col gap-6">
                {project.screenshots.map((img, i) => (
                  <ProjectImage 
                    key={i} 
                    src={img} 
                    fallbackSrc={project.fallbackScreenshots?.[i]} 
                    alt={`${project.title} screenshot ${i+1}`} 
                    className={`w-full rounded-2xl shadow-sm border object-cover ${
                      theme === 'dark' ? 'border-zinc-800' : 'border-slate-100'
                    }`} 
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function SkillsExpertise({ onSelectSkill, theme }: { onSelectSkill?: (skill: string) => void, theme?: string }) {
  const { t } = useLanguage();
  return (
    <div className="w-full flex flex-col items-start mb-12 relative z-10 pt-2">
      <div className="w-full text-left mb-6">
        <h2 className={`text-3xl font-bold tracking-tight transition-colors duration-500 ${
          theme === 'dark' ? 'text-slate-100' : 'text-slate-800'
        }`}>{t.skillsSectionTitle}</h2>
      </div>
      
      <div className="w-full flex flex-col gap-10">
        {skillsData.map((category) => (
          <div key={category.title} className="w-full flex flex-col items-start">
            <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 transition-colors duration-500 ${
              theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'
            }`}>
              <span className="text-slate-500 font-mono tracking-tighter">{'</>'}</span> {category.title}
            </h3>
            
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, sIdx) => (
                <motion.button
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ delay: sIdx * 0.05 }}
                  onClick={() => onSelectSkill?.(skill)}
                  className={`px-3.5 py-1.5 rounded-md text-[13px] font-mono tracking-wide transition-all cursor-pointer border ${
                    theme === 'dark' 
                      ? 'bg-zinc-900 text-emerald-300 border-zinc-800 hover:border-emerald-500/50' 
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-500/50 hover:text-emerald-700'
                  }`}
                >
                  {skill}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactCard({ theme }: { theme?: string }) {
  const { t } = useLanguage();
  const socials = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/nawneet-pandey-a7ab652ab' },
    { name: 'GitHub', url: 'https://github.com/nawneetpandey45' },
    { name: 'Resume', url: '/Nawneet_Pandey_Resume.pdf' }
  ];

  return (
    <div className={`w-full border rounded-3xl p-6 md:p-8 mb-6 shadow-sm flex flex-col items-stretch text-left transition-colors duration-500 ${
      theme === 'dark' ? 'bg-zinc-900/60 border-zinc-800/80 text-zinc-100' : 'bg-[#f8f9fa] border-slate-200/60 text-slate-800'
    }`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-500 ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>{t.contactsTitle}</h2>
        <span className="text-sm md:text-base text-slate-500 font-medium">@nawneetpandey45</span>
      </div>
      
      <hr className={`mb-6 transition-colors duration-500 ${theme === 'dark' ? 'border-zinc-800/60' : 'border-slate-200/80'}`} />
      
      <a 
        href="mailto:nkp98907@gmail.com" 
        className="text-emerald-500 hover:text-emerald-600 font-normal text-lg md:text-xl mb-6 self-start transition-colors"
      >
        nkp98907@gmail.com
      </a>
      
      <div className="flex flex-wrap gap-2.5">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-normal tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            {social.name}
          </a>
        ))}
      </div>
    </div>
  );
}
