import { useState, useRef, useEffect } from 'react';
import { X, Send, User, MessageSquare, Headphones } from 'lucide-react';
import { cn } from '../utils/cn';
import { useDecLocale } from '../locales/dec';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

export default function AIChatWidget() {
  const loc = useDecLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: loc.chat.welcome },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesRef = useRef<HTMLDivElement>(null);
  const [keyboard, setKeyboard] = useState<{ gap: number; visibleHeight: number } | null>(null);

  const sessionId = useRef<string>(
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `dec-sess-${Date.now()}`
  ).current;

  useEffect(() => {
    setMessages([{ id: '1', role: 'ai', content: loc.chat.welcome }]);
  }, [loc.chat.welcome]);

  useEffect(() => {
    if (isOpen && messagesRef.current) {
      const el = messagesRef.current;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Mobile: lift the panel above the on-screen keyboard (iOS/Android visual viewport)
  useEffect(() => {
    const vv = (window as any).visualViewport;
    if (!vv) return;
    const update = () => {
      const gap = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      // Ignore small differences (URL bar show/hide); only react to a real keyboard
      setKeyboard(gap > 100 ? { gap, visibleHeight: vv.height } : null);
    };
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    update();
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
    };
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages,
          sessionId,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        let errorData: Record<string, string> = {};
        try {
          errorData = JSON.parse(text);
        } catch {}
        throw new Error(errorData.reply || errorData.error || 'Network response was not ok');
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          content: data.reply || loc.chat.fallbackReply,
        },
      ]);

      if (data.leadCaptured) {
        setMessages((prev) => [
          ...prev,
          { id: (Date.now() + 2).toString(), role: 'ai', content: loc.chat.leadCaptured },
        ]);
      }
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: 'ai', content: error.message || loc.chat.busyError },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed bottom-4 ltr:right-4 rtl:left-4 sm:bottom-6 sm:ltr:right-6 sm:rtl:left-6 z-40 flex flex-col ltr:items-end rtl:items-start font-sans max-w-[calc(100vw-2rem)]"
      style={keyboard ? { bottom: keyboard.gap + 12 } : undefined}
    >
      {isOpen && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-96 mb-3 bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden h-[480px] max-h-[calc(100dvh-7rem)]"
          style={keyboard ? { maxHeight: `calc(${keyboard.visibleHeight}px - 5rem)` } : undefined}
        >
          <div className="bg-[#002F6C] text-white px-4 py-3.5 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#004EA2] flex items-center justify-center text-white">
                <Headphones className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm leading-none">{loc.chat.title}</span>
                <span className="text-[10px] font-mono text-sky-300 mt-1">{loc.chat.subtitle}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={messagesRef} className="flex-1 overflow-y-auto overscroll-contain p-4 bg-[#F4F7FA] flex flex-col gap-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex gap-2 max-w-[88%]',
                  msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                )}
              >
                <div
                  className={cn(
                    'w-7 h-7 flex items-center justify-center shrink-0 text-xs font-bold',
                    msg.role === 'user' ? 'bg-[#004EA2] text-white' : 'bg-[#002F6C] text-white'
                  )}
                >
                  {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : 'DEC'}
                </div>
                <div
                  className={cn(
                    'px-3.5 py-2.5 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-[#004EA2] text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 self-start">
                <div className="w-7 h-7 bg-[#002F6C] text-white flex items-center justify-center text-[10px] font-bold">
                  DEC
                </div>
                <div className="px-4 py-3 bg-white border border-slate-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#004EA2] rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-[#004EA2] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-[#004EA2] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={loc.chat.placeholder}
              className="flex-1 min-w-0 border border-slate-300 px-3 py-2 text-base text-slate-900 focus:outline-none focus:border-[#004EA2]"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="bg-[#004EA2] text-white px-3.5 py-2 hover:bg-[#003D82] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 bg-[#004EA2] hover:bg-[#003D82] text-white px-4 py-3 shadow-lg border border-white/15 transition-colors cursor-pointer"
        aria-label={loc.chat.triggerLabel}
      >
        {isOpen ? (
          <X className="w-4 h-4" />
        ) : (
          <>
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs font-semibold tracking-wide hidden sm:inline">
              {loc.chat.triggerLabel}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
