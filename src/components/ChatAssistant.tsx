import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  ExternalLink, 
  PhoneCall
} from 'lucide-react';
import { translations } from '../data/portfolioData';
import { askGeminiAssistant, generateLocalAssistantReply } from '../services/aiChatService';
import type { Language, ChatMessage } from '../types';

interface ChatAssistantProps {
  lang: Language;
}

// Rich Formatter for AI responses (parses bold, lists, bullets)
const FormattedMessage: React.FC<{ text: string; isUser: boolean }> = ({ text, isUser }) => {
  if (isUser) {
    return <span className="whitespace-pre-line font-medium">{text}</span>;
  }

  const lines = text.split('\n');

  const renderFormattedLine = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-extrabold text-[var(--text)] text-amber-500 dark:text-amber-400">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="space-y-1.5 leading-relaxed text-xs">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }

        // Numbered list: 1. 2. 3.
        const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-0.5 mt-1">
              <span className="w-4 h-4 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                {numberedMatch[1]}
              </span>
              <div className="flex-1">
                {renderFormattedLine(numberedMatch[2])}
              </div>
            </div>
          );
        }

        // Bullet point: • or -
        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
          const bulletText = trimmed.replace(/^[•\-]\s*/, '');
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 mt-1.5"></span>
              <div className="flex-1">
                {renderFormattedLine(bulletText)}
              </div>
            </div>
          );
        }

        return (
          <p key={idx} className="text-[var(--text)] opacity-95">
            {renderFormattedLine(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

const ChatAssistant: React.FC<ChatAssistantProps> = ({ lang }) => {
  const t = translations[lang].chat;
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'ai' | 'wa'>('ai');
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // WhatsApp compose state
  const [waName, setWaName] = useState('');
  const [waMessage, setWaMessage] = useState('');

  // Initial messages
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: t.greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && activeTab === 'ai') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen, activeTab]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Call Google Gemini API (with seamless fallback to offline local knowledge engine)
      const reply = await askGeminiAssistant(text, updatedMessages, lang);
      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      const fallbackReply = generateLocalAssistantReply(text, lang);
      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleOpenWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const greeting = waName.trim()
      ? `Halo Fajar, perkenalkan saya ${waName.trim()}.`
      : 'Halo Fajar,';

    const defaultContent = lang === 'en'
      ? 'I came across your portfolio and would like to discuss an opportunity / project.'
      : 'Saya melihat portofolio Anda dan tertarik mendiskusikan peluang kerja sama / proyek.';

    const content = waMessage.trim() || defaultContent;
    
    // Explicit double newline (\n\n) so WhatsApp renders clean paragraph breaks!
    const fullText = `${greeting}\n\n${content}`;
    const encoded = encodeURIComponent(fullText);
    window.open(`https://wa.me/6285779039757?text=${encoded}`, '_blank');
  };

  const promptPills = [
    t.prompt1,
    t.prompt2,
    t.prompt3,
    t.prompt4
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-[80] flex items-center gap-3">
        {!isOpen && (
          <div 
            onClick={() => setIsOpen(true)}
            className="cursor-pointer group flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-full bg-[var(--text)] text-[var(--bg)] shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-[var(--border)]"
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <Bot size={20} className="text-[var(--accent)] group-hover:rotate-12 transition-transform" />
            </div>

            <div className="text-left hidden sm:block">
              <p className="text-[10px] font-bold uppercase tracking-wider leading-none text-[var(--accent)]">
                Fajar AI
              </p>
              <p className="text-[11px] font-extrabold tracking-tight mt-0.5">
                {t.triggerBadge}
              </p>
            </div>

            <div className="w-8 h-8 rounded-full bg-[var(--accent)] text-white flex items-center justify-center ml-1 shadow-sm">
              <MessageSquare size={15} />
            </div>
          </div>
        )}
      </div>

      {/* Floating Chat Modal with Soft Transparency */}
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed bottom-6 right-4 sm:right-6 z-[90] w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[85vh] card-minimal rounded-[2.5rem] shadow-2xl border border-[var(--border)] flex flex-col bg-[var(--bg)]/95 backdrop-blur-xl text-[var(--text)] overflow-hidden overscroll-contain animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[var(--icon-bg)]/80 border-b border-[var(--border)] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[var(--accent)] to-blue-500 text-white flex items-center justify-center font-bold text-sm shadow-md">
                  <Bot size={22} />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[var(--bg)] rounded-full"></span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold tracking-tight">
                  {t.headerTitle}
                </h4>
                <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {t.headerStatus}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--border)]/40 transition-colors"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 p-1.5 bg-[var(--icon-bg)]/50 border-b border-[var(--border)] shrink-0 text-xs font-bold">
            <button
              onClick={() => setActiveTab('ai')}
              className={`py-2 rounded-xl flex items-center justify-center gap-2 transition-all ${activeTab === 'ai' ? 'bg-[var(--bg)] text-[var(--text)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}
            >
              <Bot size={14} className={activeTab === 'ai' ? 'text-[var(--accent)]' : ''} />
              <span>{t.tabAi}</span>
            </button>
            <button
              onClick={() => setActiveTab('wa')}
              className={`py-2 rounded-xl flex items-center justify-center gap-2 transition-all ${activeTab === 'wa' ? 'bg-emerald-600 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}
            >
              <PhoneCall size={14} />
              <span>{t.tabWa}</span>
            </button>
          </div>

          {/* Tab Content 1: AI Chat */}
          {activeTab === 'ai' && (
            <div className="flex flex-col flex-grow min-h-0 overflow-hidden">
              {/* Message List */}
              <div
                data-lenis-prevent
                className="flex-grow min-h-0 p-4 overflow-y-auto overscroll-contain space-y-4 text-xs"
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-[var(--accent)] text-white font-medium rounded-br-sm shadow-md'
                          : 'bg-[var(--icon-bg)] text-[var(--text)] border border-[var(--border)] rounded-bl-sm shadow-sm'
                      }`}
                    >
                      <FormattedMessage text={m.text} isUser={m.sender === 'user'} />
                    </div>
                    <span className="text-[9px] text-[var(--text-muted)] opacity-60 mt-1 px-1">
                      {m.timestamp}
                    </span>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-[var(--icon-bg)] text-[var(--text)] border border-[var(--border)] w-20">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Prompt Suggestions Pills */}
              {messages.length <= 3 && !isTyping && (
                <div className="px-4 py-2 border-t border-[var(--border)]/60 bg-[var(--icon-bg)]/30 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                  {promptPills.map((pill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(pill)}
                      className="px-3 py-1.5 rounded-full bg-[var(--icon-bg)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[10px] font-semibold whitespace-nowrap transition-colors"
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3 bg-[var(--icon-bg)]/80 border-t border-[var(--border)] flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={t.inputPlaceholder}
                  className="flex-grow px-4 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text)] placeholder-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent)] transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="p-2.5 rounded-xl bg-[var(--accent)] text-white hover:opacity-90 active:scale-95 transition-all disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
          )}

          {/* Tab Content 2: WhatsApp Direct */}
          {activeTab === 'wa' && (
            <div
              data-lenis-prevent
              className="flex-grow min-h-0 p-5 overflow-y-auto overscroll-contain flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                  <h5 className="text-xs font-bold flex items-center gap-2">
                    <PhoneCall size={14} />
                    {t.waTitle}
                  </h5>
                  <p className="text-[11px] mt-1 opacity-90 leading-relaxed">
                    {t.waDesc}
                  </p>
                </div>

                <form onSubmit={handleOpenWhatsApp} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-[var(--text-muted)]">
                      {t.waNameLabel}
                    </label>
                    <input
                      type="text"
                      value={waName}
                      onChange={(e) => setWaName(e.target.value)}
                      placeholder={t.waNamePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--icon-bg)] border border-[var(--border)] text-xs text-[var(--text)] placeholder-[var(--text-muted)]/50 focus:outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-[var(--text-muted)]">
                      {t.waMsgLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={waMessage}
                      onChange={(e) => setWaMessage(e.target.value)}
                      placeholder={t.waMsgPlaceholder}
                      className="w-full p-3 rounded-xl bg-[var(--icon-bg)] border border-[var(--border)] text-xs text-[var(--text)] placeholder-[var(--text-muted)]/50 focus:outline-none focus:border-emerald-500 transition-all resize-none"
                    />
                    <p className="text-[9px] text-[var(--text-muted)] opacity-70 mt-1 italic">
                      Pesan akan otomatis diformat dengan salam pembuka di baris pertama dan isi pesan di baris baru.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-95 transition-all mt-4"
                  >
                    <span>{t.waBtn}</span>
                    <ExternalLink size={14} />
                  </button>
                </form>
              </div>

              <div className="pt-4 border-t border-[var(--border)] text-center">
                <p className="text-[10px] text-[var(--text-muted)]">
                  Nomor Terverifikasi: <span className="font-bold text-[var(--text)]">+62 857-7903-9757</span>
                </p>
              </div>
            </div>
          )}

        </div>
      )}
    </>
  );
};

export default ChatAssistant;
