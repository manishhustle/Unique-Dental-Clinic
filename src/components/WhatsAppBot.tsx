import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  Send,
  RotateCcw,
  ExternalLink,
  AlertCircle,
  Sparkles,
  Smile,
  ShieldCheck,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import {
  detectBotCategory,
  type BotCategory,
  type SiteTranslations,
  type TranslatedQuickQuestion,
} from '../data/translations';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  time: string;
  // Structured localization keys so switching EN | RW | FR re-translates existing exchanges seamlessly
  kind: 'welcome' | 'quick-prompt' | 'quick-reply' | 'custom-user' | 'custom-reply';
  category?: BotCategory;
  customText?: string;
}

function getFormattedTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  time: '',
  kind: 'welcome',
};

const QUICK_ICON_MAP = {
  emergency: AlertCircle,
  cleaning: Sparkles,
  braces: Smile,
  insurance: ShieldCheck,
} as const;

interface WhatsAppBotProps {
  t: SiteTranslations;
}

export function WhatsAppBot({ t }: WhatsAppBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!hasUserInteracted) return;
    const container = listRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isTyping, hasUserInteracted]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const scheduleBotMessage = (userMsg: ChatMessage, botMsg: ChatMessage) => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    setHasUserInteracted(true);
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReduced ? 0 : 260;

    timeoutRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleQuickQuestion = (item: TranslatedQuickQuestion) => {
    const now = Date.now();
    const time = getFormattedTime();
    scheduleBotMessage(
      {
        id: `u-${now}`,
        sender: 'user',
        time,
        kind: 'quick-prompt',
        category: item.id,
      },
      {
        id: `b-${now}`,
        sender: 'bot',
        time,
        kind: 'quick-reply',
        category: item.id,
      },
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setDraft('');
    const category = detectBotCategory(cleaned);
    const now = Date.now();
    const time = getFormattedTime();

    scheduleBotMessage(
      {
        id: `u-${now}`,
        sender: 'user',
        time,
        kind: 'custom-user',
        customText: cleaned,
      },
      {
        id: `b-${now}`,
        sender: 'bot',
        time,
        kind: 'custom-reply',
        category,
        customText: cleaned,
      },
    );
    inputRef.current?.focus();
  };

  const handleReset = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    setIsTyping(false);
    setDraft('');
    setMessages([INITIAL_MESSAGE]);
    setHasUserInteracted(false);
  };

  const resolveMessage = (msg: ChatMessage) => {
    if (msg.kind === 'welcome') {
      return {
        text: t.bot.welcome,
        whatsappDraft: t.bot.welcomeDraft,
        isUrgent: false,
      };
    }

    if (msg.kind === 'quick-prompt' && msg.category) {
      const q = t.bot.quickQuestions.find((item) => item.id === msg.category);
      return {
        text: q?.prompt ?? '',
        whatsappDraft: undefined,
        isUrgent: false,
      };
    }

    if (msg.kind === 'quick-reply' && msg.category) {
      const q = t.bot.quickQuestions.find((item) => item.id === msg.category);
      return {
        text: q?.reply ?? t.bot.welcome,
        whatsappDraft: q?.whatsappDraft ?? t.bot.welcomeDraft,
        isUrgent: Boolean(q?.isUrgent),
      };
    }

    if (msg.kind === 'custom-reply' && msg.category) {
      const replyData = t.bot.replies[msg.category];
      const original = msg.customText ?? '';
      return {
        text: replyData.text,
        whatsappDraft: `${replyData.draftPrefix}"${original}"`,
        isUrgent: Boolean(replyData.isUrgent),
      };
    }

    return {
      text: msg.customText ?? '',
      whatsappDraft: undefined,
      isUrgent: false,
    };
  };

  return (
    <div
      className="flex h-full min-h-[500px] flex-col overflow-hidden rounded-[24px] border border-[#DBE8E8] bg-white shadow-[0_24px_60px_-28px_rgba(11,37,69,0.22)]"
      role="region"
      aria-label={t.bot.ariaLabel}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between gap-3 bg-[#0B2545] px-5 py-4 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5">
            <BrandLogo variant="mark" className="h-full w-full rounded-full" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-[15px] font-semibold leading-tight text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#CCFBF1]">
              {t.bot.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
          title={t.bot.restartTitle}
          aria-label={t.bot.restartTitle}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Message Stream */}
      <div
        ref={listRef}
        className="chat-scroll flex-1 space-y-3.5 overflow-y-auto bg-[#F4F9F9] px-4 py-4 md:px-5 max-h-[340px]"
        aria-live="polite"
      >
        <div className="text-center text-[11px] font-medium text-[#64748B]">
          {t.bot.todayLabel}
        </div>

        {messages.map((msg) => {
          const resolved = resolveMessage(msg);
          return (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'rounded-br-sm bg-[#0F766E] text-white'
                    : 'rounded-bl-sm border border-[#DBE8E8] bg-white text-[#0B2545]'
                }`}
              >
                <p>{resolved.text}</p>

                {msg.sender === 'bot' && resolved.whatsappDraft && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E6F0F0] pt-2.5">
                    <a
                      href={buildWhatsAppUrl(resolved.whatsappDraft)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        resolved.isUrgent
                          ? 'bg-[#0B2545] text-white hover:bg-[#13355E]'
                          : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.bot.continueBtn}</span>
                      <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                    </a>

                    {resolved.isUrgent && (
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2545] transition-colors hover:bg-[#F4F9F9] tabular-nums"
                      >
                        <Phone className="h-3 w-3" aria-hidden="true" />
                        <span>{t.bot.callNowBtn}</span>
                      </a>
                    )}
                  </div>
                )}

                <span
                  className={`mt-1.5 block text-right text-[11px] tabular-nums ${
                    msg.sender === 'user' ? 'text-white/80' : 'text-[#64748B]'
                  }`}
                >
                  {msg.time || t.bot.nowLabel}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm border border-[#DBE8E8] bg-white px-4 py-3 text-xs font-medium text-[#64748B]">
              {t.bot.typingText}
            </div>
          </div>
        )}
      </div>

      {/* Quick Questions */}
      <div className="border-t border-[#DBE8E8] bg-white px-4 pb-2.5 pt-3 md:px-5">
        <p className="mb-2 text-xs font-medium text-[#64748B]">{t.bot.quickTitle}</p>
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {t.bot.quickQuestions.map((item) => {
            const Icon = QUICK_ICON_MAP[item.id as keyof typeof QUICK_ICON_MAP];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleQuickQuestion(item)}
                className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  item.isUrgent
                    ? 'border-[#0B2545]/15 bg-[#0B2545]/[0.03] text-[#0B2545] hover:border-[#0B2545]/35 hover:bg-[#0B2545]/[0.06]'
                    : 'border-[#DBE8E8] bg-[#F4F9F9] text-[#0B2545] hover:border-[#0D9488]/50 hover:bg-[#F0FDFA]'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    item.isUrgent ? 'text-[#0B2545]' : 'text-[#0F766E]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Message Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#E6F0F0] bg-white px-4 py-3 md:px-5"
      >
        <label htmlFor="bot-message-input" className="sr-only">
          {t.bot.inputLabel}
        </label>
        <input
          ref={inputRef}
          id="bot-message-input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t.bot.inputPlaceholder}
          className="h-11 min-w-0 flex-1 rounded-full border border-[#DBE8E8] bg-[#F4F9F9] px-4 text-sm text-[#0B2545] placeholder:text-[#64748B] transition-colors focus:border-[#0D9488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white transition-colors duration-150 hover:bg-[#115E59] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
          aria-label={t.bot.sendLabel}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
