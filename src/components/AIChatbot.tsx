import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mic, MicOff, Send, Sparkles, Minimize2, Bot } from 'lucide-react';
import type { Role } from '@/data/roles';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import AISignal from '@/components/animations/AISignal';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
};

type AIChatbotProps = {
  currentRole: Role;
};

const QUICK_REPLIES = [
  'Which role should I select?',
  'How do I log in?',
  'What features are available?',
  'Help me get started',
  'Explain the platform',
  'How does AI matching work?',
];

function getBotResponse(input: string, role: Role): string {
  const q = input.toLowerCase();

  if (q.includes('which role') || q.includes('role should') || q.includes('select role')) {
    return 'If you are looking for jobs, choose Candidate. If you are hiring, choose Recruiter. If you manage system settings, choose Admin. If you conduct interviews, choose Interviewer. For corporate hiring, choose HR Manager or Company. For contract work, choose Freelancer.';
  }
  if (q.includes('log in') || q.includes('login') || q.includes('sign in')) {
    return `To log in as ${role.label}, use the login form on the right side of the screen. Enter your credentials and click "Sign in as ${role.label}" to access your dashboard.`;
  }
  if (q.includes('sign up') || q.includes('register') || q.includes('create account')) {
    return `To create an account as ${role.label}, click "Create account" below the login form. You'll need a work email, password, and your role details.`;
  }
  if (q.includes('feature') || q.includes('what')) {
    const feats = role.features.join(', ');
    return `As ${role.label}, you get: ${feats}. Everything is powered by AI to streamline your workflow.`;
  }
  if (q.includes('start') || q.includes('get started') || q.includes('onboard')) {
    return `To get started as ${role.label}:\n1. Select your role\n2. Enter your credentials or create an account\n3. Complete your profile\n4. Explore your personalized dashboard`;
  }
  if (q.includes('recruit')) {
    return 'Our AI-powered platform helps you: source top talent, match candidates to roles with 90%+ accuracy, streamline interviews, and make data-driven hiring decisions.';
  }
  if (q.includes('ai match') || q.includes('matching')) {
    return 'AI Matching analyzes candidate skills, experience, and preferences against job requirements. It scores each match from 0-100% and ranks the best candidates automatically.';
  }
  if (q.includes('candidate') || q.includes('job')) {
    return `Candidate role lets you: ${role.features.join(', ')}. Ready to explore opportunities? Select Candidate to continue.`;
  }
  if (q.includes('admin') || q.includes('system')) {
    return 'System control mode activated. As Admin, you manage platform settings, users, security, and configuration efficiently.';
  }
  if (q.includes('interview')) {
    return 'Interviewer tools include: structured interviews, evaluation forms, scorecards, and real-time feedback sharing with the hiring team.';
  }
  if (q.includes('hire') || q.includes('talent')) {
    return 'Recruiter tools let you source talent, rank candidates, automate screening, and manage offers — all powered by AI assistance.';
  }
  if (q.includes('chat') || q.includes('bot') || q.includes('assistant')) {
    return "I'm your AI assistant! I can help with role selection, login guidance, feature explanations, and platform navigation. Try asking me anything about how My-Talent works.";
  }
  if (q.includes('voice')) {
    return 'You can use voice commands by clicking the microphone button. Ask me questions aloud and I\'ll respond here in the chat — it works when your browser supports speech recognition.';
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return `Hello! As ${role.label}, I'm here to assist you. ${role.greeting}`;
  }
  if (q.includes('thank')) {
    return "You're welcome! Feel free to ask me anything else.";
  }
  if (q.includes('pipeline') || q.includes('workflow')) {
    return `${role.label} workflows include: automating candidate pipelines, tracking each stage (Applied → Screening → Interview → Offer → Hired), and sharing team insights.`;
  }
  if (q.includes('analytics') || q.includes('report')) {
    return 'Analytics provide: pipeline conversion rates, time-to-hire trends, skill gap insights, and AI-powered candidate quality scoring.';
  }
  if (q.includes('language') || q.includes('voice')) {
    return 'I understand natural language! Feel free to type or use the microphone to speak your questions.';
  }

  return `As ${role.label}, here are my recommendations: Use the AI Matching system to rank candidates, track your pipeline stages for better visibility, and enable alerts for new opportunities. You can also ask me about role features, login help, or onboarding steps.`;
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function AIChatbot({ currentRole }: AIChatbotProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function sendMessage(text?: string) {
    const content = (text ?? input).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      text: content,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const response = getBotResponse(content, currentRole);
      const botMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        text: response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, 1100);
  }

  const sendMessageRef = useRef(sendMessage);
  useEffect(() => {
    sendMessageRef.current = sendMessage;
  }, [sendMessage]);

  const handleVoiceInput = useCallback((text: string) => {
    sendMessageRef.current(text);
  }, []);

  const { voiceState, supported, startListening, stopListening } = useVoiceAssistant(handleVoiceInput);

  useEffect(() => {
    if (!open || messages.length > 0) return;
    const welcome: ChatMessage = {
      id: generateId(),
      role: 'assistant',
      text: `${currentRole.greeting} I'm your AI assistant — ask me anything about roles, login, or platform features.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([welcome]);
  }, [open, currentRole]);

  function handleSend() {
    sendMessage();
  }

  function handleQuickReply(q: string) {
    sendMessage(q);
  }

  function handleVoiceToggle() {
    if (voiceState === 'listening') stopListening();
    else startListening();
  }

  return (
    <>
      {/* Floating bot button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 15 }}
        onClick={() => {
          setOpen(true);
          setMinimized(false);
        }}
        className="fixed bottom-6 right-6 z-50 grid place-items-center w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow-xl shadow-blue-500/30 hover:shadow-cyan-400/30 hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="Open AI assistant"
      >
        <Sparkles className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0a1224] animate-pulse" />
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-[400px] h-[560px] max-h-[calc(100vh-8rem)] overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[rgba(10,16,32,0.95)] backdrop-blur-2xl shadow-2xl shadow-black/50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)] bg-[rgba(255,255,255,0.03)] shrink-0">
              <div className="relative">
                <div className="grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0a1224]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[var(--color-ink)]">Talent AI</div>
                <div className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-signal-pulse" />
                  Online · {currentRole.label} mode
                </div>
              </div>
              <button
                onClick={() => setMinimized(true)}
                className="grid place-items-center w-8 h-8 rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[rgba(255,255,255,0.06)] hover:-translate-y-0.5 transition-all duration-[var(--motion-fast)]"
                aria-label="Minimize chat"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="grid place-items-center w-8 h-8 rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[rgba(255,255,255,0.06)] hover:-translate-y-0.5 transition-all duration-[var(--motion-fast)]"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-br-md'
                        : 'bg-[rgba(59,130,246,0.12)] text-[var(--color-ink)] border border-[rgba(59,130,246,0.2)] rounded-bl-md'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{m.text}</div>
                    <div className={`text-[10px] mt-1.5 ${m.role === 'user' ? 'text-blue-100/70' : 'text-[var(--color-ink-faint)]'}`}>
                      {m.time}
                    </div>
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[rgba(59,130,246,0.12)] border border-[rgba(59,130,246,0.2)] rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-blue-400" style={{ animationDelay: '0.15s' }} />
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-blue-400" style={{ animationDelay: '0.3s' }} />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 shrink-0">
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                {QUICK_REPLIES.map((q, i) => (
                  <button
                    key={q}
                    onClick={() => handleQuickReply(q)}
                    className="shrink-0 px-3 py-1.5 rounded-full text-xs bg-[rgba(59,130,246,0.1)] text-blue-300 border border-[rgba(59,130,246,0.25)] hover:bg-[rgba(59,130,246,0.2)] hover:text-blue-200 transition-all duration-200"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-[var(--color-border)] bg-[rgba(255,255,255,0.02)] shrink-0">
              <div className="flex items-center gap-2">
                {/* Voice button */}
                {supported ? (
                  <button
                    onClick={handleVoiceToggle}
                    className={`relative grid place-items-center w-10 h-10 rounded-xl transition-all duration-300 shrink-0 ${
                      voiceState === 'listening'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
                        : voiceState === 'processing'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-[rgba(59,130,246,0.12)] text-blue-400 border border-[rgba(59,130,246,0.25)] hover:bg-[rgba(59,130,246,0.2)]'
                    }`}
                    aria-label="Voice input"
                  >
                    {voiceState === 'listening' ? (
                      <>
                        <MicOff className="w-4 h-4" />
                        <span className="absolute inset-0 rounded-xl border-2 border-red-400/30 animate-ping" />
                      </>
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </button>
                ) : null}

                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={voiceState === 'listening' ? 'Listening…' : 'Ask me anything…'}
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-xl text-sm bg-[rgba(255,255,255,0.05)] border border-[var(--color-border)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none focus:border-[rgba(59,130,246,0.5)] transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() && !typing}
                  className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white hover:from-blue-400 hover:to-cyan-400 hover:-translate-y-0.5 active:scale-95 disabled:opacity-40 disabled:hover:translate-y-0 transition-all duration-[var(--motion-fast)] shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {!supported && (
                <p className="text-[10px] text-[var(--color-ink-faint)] mt-2 text-center">
                  Voice input not supported in this browser — text chat is fully available.
                </p>
              )}
            </div>
          </motion.div>
        )}

        {/* Minimized pill */}
        {open && minimized && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => setMinimized(false)}
            className="fixed bottom-24 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full border border-[var(--color-border)] bg-[rgba(10,16,32,0.95)] backdrop-blur-xl shadow-xl hover:border-[var(--color-border-strong)] transition-colors"
          >
            <div className="relative">
              <div className="grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border-2 border-[#0a1020]" />
            </div>
            <span className="text-sm text-[var(--color-ink)]">AI Assistant</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}