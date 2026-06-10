import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const knowledgeBase: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['skill', 'know', 'language', 'tech', 'technology', 'stack', 'tool'],
    answer: `Ubaidulla is proficient in Python, JavaScript, Java, C, C++, HTML, and CSS. His tech stack includes Streamlit, Gradio, Firebase, MySQL, XAMPP, and Adobe Premiere Pro. He specializes in NLP, Machine Learning, Generative AI, and Prompt Engineering.`
  },
  {
    keywords: ['project', 'build', 'create', 'work', 'portfolio'],
    answer: `He has built 3 standout projects:\n1. Automated Resume Screening System — NLP + ML (Python, Streamlit)\n2. AI Story & Poem Generator — Generative AI with Google Gemini API\n3. Tourism Management System — Full-stack web app (HTML/CSS/JS, MySQL)`
  },
  {
    keywords: ['education', 'study', 'degree', 'college', 'university', 'school', 'btech', 'diploma'],
    answer: `Educational background:\n• B.Tech CSE (Artificial Intelligence) — MITS, Madanapalle (2024–Present)\n• Diploma in Computer Engineering (90%) — Govt. Polytechnic College, Proddatur (2021–2024)\n• SSC (100%) — Geethanjali High School (2011–2021)`
  },
  {
    keywords: ['experience', 'intern', 'internship', 'job', 'work', 'company'],
    answer: `He has completed 3 internships:\n1. Generative AI Intern @ Saredufy Web Plus Academy (June–Aug 2025, Remote) — LLMs, Gemini API\n2. Resume Screening Intern @ TechSaksham/Microsoft & SAP (Feb–Mar 2024, Remote) — NLP pipelines\n3. Video Editing Intern @ Marvel Geospatial Solutions (Jun–Dec 2023, Hyderabad) — NHAI drone footage`
  },
  {
    keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'linkedin', 'github'],
    answer: `You can reach Ubaidulla at:\n📧 skubaid05@gmail.com\n📞 +91 9392438617\n🐙 github.com/ubaidshaik\n💼 linkedin.com/in/u-s-a63550253`
  },
  {
    keywords: ['cyber', 'security', 'hack', 'wireshark', 'nmap', 'linux', 'network'],
    answer: `He is actively learning offensive security including ethical hacking, network analysis with Wireshark, port scanning with Nmap, and Linux administration. He aims to bridge AI and cybersecurity.`
  },
  {
    keywords: ['ai', 'artificial intelligence', 'ml', 'machine learning', 'nlp', 'generative', 'gemini', 'llm'],
    answer: `AI is his primary domain. He has worked on NLP-powered resume screening, Generative AI content generation using Gemini API, and prompt engineering. He's pursuing a B.Tech in CSE (AI) and has 2 AI-focused internships.`
  },
  {
    keywords: ['certification', 'certificate', 'award'],
    answer: `Certifications earned:\n• AI Internship — TechSaksham (Microsoft & SAP)\n• Generative AI Internship — Saredufy Web Plus Academy\n• Video Editing Internship — Marvel Geospatial Solutions\n• Content Writing Internship — InAmigos Foundation`
  },
  {
    keywords: ['hello', 'hi', 'hey', 'who', 'about', 'introduce', 'yourself'],
    answer: `Hi! I'm an AI assistant for Kamalapuram Shaik Ubaidulla's portfolio. He's an AI Engineer, Cybersecurity Enthusiast, and Full Stack Developer from India. Ask me about his skills, projects, experience, education, or how to contact him!`
  },
];

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const entry of knowledgeBase) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.answer;
    }
  }
  return "I can answer questions about Ubaidulla's skills, projects, experience, education, certifications, or contact info. Try asking about any of those!";
}

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hi! I'm Ubaidulla's AI assistant. Ask me about his skills, projects, experience, or how to reach him." }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { role: 'assistant', text: getBotResponse(trimmed) }]);
    }, 800 + Math.random() * 400);
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
          boxShadow: '0 0 30px rgba(0,212,255,0.4)',
        }}
        data-testid="ai-assistant-toggle"
        aria-label="Open AI Assistant"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative">
              <Bot className="w-6 h-6 text-white" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-[#050505] animate-pulse"></span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'rgba(5,5,5,0.95)',
              border: '1px solid rgba(0,212,255,0.2)',
              boxShadow: '0 0 40px rgba(0,212,255,0.1), 0 25px 50px rgba(0,0,0,0.7)',
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3 flex items-center gap-3"
              style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1))', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">Ask About Ubaidulla</p>
                <p className="text-[#00d4ff] text-xs font-mono">AI Assistant · Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
                    style={
                      msg.role === 'user'
                        ? { background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', color: '#fff', borderBottomRightRadius: '4px' }
                        : { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.85)', border: '1px solid rgba(255,255,255,0.08)', borderBottomLeftRadius: '4px' }
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 rounded-bl-sm">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                          className="w-1.5 h-1.5 bg-primary rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <form
                className="flex gap-2"
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground outline-none focus:border-primary/40 transition-colors font-mono"
                  data-testid="ai-assistant-input"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-40 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
                  data-testid="ai-assistant-send"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
