import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react';
import { CONTACT } from '../data/site';
import { LANGUAGES, useLanguage } from '../i18n';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  whatsappUrl?: string;
}

const openWhatsAppLink = (url: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const ChatWidget = () => {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setInput('');

    const langLabel = LANGUAGES.find((l) => l.code === lang)?.label || 'English';
    const userTurns = messages.filter((m) => m.role === 'user').map((m) => `- ${m.content}`);
    const fullMessageLines = [
      'Hi Royal Goa Adventures, I have an enquiry from your website:',
      '',
      `Message: ${text}`,
      ...(userTurns.length > 0 ? ['', 'Previous messages:', ...userTurns] : []),
      '',
      `Preferred language: ${langLabel}`,
      `Page: ${window.location.pathname}${window.location.hash}`,
    ];
    const whatsappUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(fullMessageLines.join('\n'))}`;

    setMessages((m) => [
      ...m,
      { role: 'user', content: text },
      {
        role: 'assistant',
        content: `Your message has been prepared for our WhatsApp team (${CONTACT.phoneDisplay}). Tap below if WhatsApp didn't open automatically.`,
        whatsappUrl,
      },
    ]);

    openWhatsAppLink(whatsappUrl);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          className="animate-shelf-panel w-[min(92vw,380px)] overflow-hidden rounded-3xl border border-white/10 bg-[#10131b]/95 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          data-testid="chat-panel"
        >
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div>
              <p className="font-heading text-sm font-semibold text-white">{t('chatTitle')}</p>
              <p className="mt-1 text-[12px] leading-snug text-white/50">{t('chatIntro')}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close the concierge"
              data-testid="chat-close-button"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div ref={scrollRef} className="h-72 space-y-3 overflow-y-auto px-5 py-4" data-testid="chat-messages">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <p className="max-w-[240px] text-[12px] leading-relaxed text-white/45">{t('chatIntro')}</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'ml-auto bg-gold text-obsidian'
                    : 'border border-white/10 bg-white/[0.04] text-white/85'
                }`}
              >
                <p>{m.content}</p>
                {m.whatsappUrl && (
                  <a
                    href={m.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-obsidian transition-transform hover:scale-[1.02]"
                  >
                    Open in WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') send();
              }}
              placeholder={t('chatPlaceholder')}
              data-testid="chat-input"
              className="min-h-[44px] w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-white/25 focus:border-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={send}
              aria-label="Send message on WhatsApp"
              data-testid="chat-send-button"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold text-obsidian transition-transform hover:scale-105 active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <a
            href={CONTACT.whatsappMessage}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 border-t border-white/10 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-gold"
            data-testid="chat-whatsapp-link"
          >
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp {CONTACT.phoneDisplay}
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open WhatsApp concierge"
        data-testid="chat-open-button"
        className="group flex items-center gap-2.5 rounded-full bg-gold px-4 py-3.5 text-obsidian shadow-[0_18px_40px_rgba(255,184,0,0.35)] transition-transform hover:scale-105 active:scale-95 sm:px-5"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden text-[12px] font-semibold uppercase tracking-[0.14em] sm:inline">
          {open ? 'Close' : 'WhatsApp'}
        </span>
      </button>
    </div>
  );
};

export default ChatWidget;
