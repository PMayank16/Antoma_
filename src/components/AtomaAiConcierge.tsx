"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import {
  Bot,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import {
  AI_QUICK_PROMPTS,
  generateStaticAiReply,
  getWelcomeMessage,
  type AiAction,
} from "@/lib/atomaAiAssistant";
import { formatINR } from "@/lib/currency";
import { buildWhatsAppBookingUrl } from "@/lib/whatsapp";
import { AtomaAMonogram } from "./AtomaLogo";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  actions?: AiAction[];
}

function renderFormattedLine(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-blush/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function AtomaAiConcierge() {
  const pathname = usePathname();
  const {
    cart,
    subtotal,
    finalTotal,
    promoCode,
    applyPromoCode,
    setBagOpen,
  } = useStore();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const intro = getWelcomeMessage();
    return [
      {
        id: "ai-intro",
        sender: "ai",
        text: intro.text,
        actions: intro.actions,
      },
    ];
  });

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const liveWhatsAppUrl = useMemo(() => {
    if (cart.length === 0) {
      return buildWhatsAppBookingUrl(
        `Hello Atoma (${BRAND_CONFIG.founder.name}'s Team)! I'd like help choosing and booking jewellery. (Promo code: ${BRAND_CONFIG.promo.code} for 10% OFF)`
      );
    }
    const itemsList = cart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} x ${item.quantity} (${formatINR(
            item.product.price * item.quantity
          )})`
      )
      .join("\n");
    return buildWhatsAppBookingUrl(
      `✨ Hello Atoma! I want to book my bag items:\n${itemsList}\nTotal: ${formatINR(
        finalTotal
      )}${promoCode ? ` (Promo ${promoCode} applied)` : ""}`
    );
  }, [cart, finalTotal, promoCode]);

  const sendUserQuery = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    const reply = generateStaticAiReply(trimmed, {
      cart,
      subtotal,
      finalTotal,
      promoCode,
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `usr-${prev.length + 1}`,
        sender: "user",
        text: trimmed,
      },
      {
        id: `ai-${prev.length + 2}`,
        sender: "ai",
        text: reply.text,
        actions: reply.actions,
      },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    sendUserQuery(input);
    setInput("");
  };

  const handleActionClick = (action: AiAction) => {
    if (action.type === "scroll" && action.target) {
      const el = document.querySelector(action.target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    } else if (action.type === "open_bag") {
      setIsOpen(false);
      setBagOpen(true);
    } else if (action.type === "apply_promo") {
      const res = applyPromoCode(BRAND_CONFIG.promo.code);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-promo-${prev.length + 1}`,
          sender: "ai",
          text: `✅ ${res.message} Open your Bag anytime to view the discount and tap **Book on WhatsApp (${BRAND_CONFIG.whatsapp.raw})**!`,
          actions: [
            { label: "Open Bag Now", type: "open_bag" },
            { label: "Book on WhatsApp", type: "whatsapp" },
          ],
        },
      ]);
    } else if (action.type === "whatsapp") {
      window.open(liveWhatsAppUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (pathname?.startsWith("/74x2el45xxuy3vbk-Admin")) return null;

  return (
    <>
      {/* Floating Concierge & Direct WhatsApp Dock */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        {/* Direct WhatsApp Booking Button */}
        <a
          href={liveWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat & Book on WhatsApp ${BRAND_CONFIG.whatsapp.raw}`}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-800/20 bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:bg-emerald-800"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">
            WhatsApp Book ({BRAND_CONFIG.whatsapp.raw})
          </span>
          <span className="sm:hidden">WhatsApp</span>
        </a>

        {/* AI Concierge Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Open Atoma AI Concierge"
          className="inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-ink px-4 py-2.5 text-xs font-semibold text-cream shadow-xl transition hover:scale-[1.02] hover:bg-taupe"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/60 bg-ink">
            <AtomaAMonogram className="h-6 w-6" darkBackdrop />
          </span>
          <span>{isOpen ? "Close AI Guide" : "Ask Atoma AI"}</span>
          <Sparkles className="h-3.5 w-3.5 text-gold-light" />
        </button>
      </div>

      {/* Static AI Concierge Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Atoma AI Concierge Chat"
          className="fixed right-4 bottom-32 z-50 flex h-[520px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-[1.75rem] border border-gold/50 bg-cream shadow-2xl sm:right-6 sm:bottom-34"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-gold/30 bg-ink px-5 py-4 text-cream">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-ink">
                <AtomaAMonogram className="h-8 w-8" darkBackdrop />
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-serif text-lg font-semibold leading-none">
                  <span>Atoma™ AI Guide</span>
                  <Bot className="h-4 w-4 text-gold-light" />
                </p>
                <p className="mt-1 text-[10px] tracking-wider text-gold-light uppercase">
                  Personal Care &amp; Styling • Maison {BRAND_CONFIG.founder.name}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI chat"
              className="rounded-full p-1.5 text-cream/70 transition hover:bg-cream/10 hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Prompt Bar */}
          <div className="border-b border-hairline bg-ivory px-4 py-2.5">
            <p className="mb-1.5 text-[10px] font-semibold tracking-wider text-muted uppercase">
              Quick Questions (Tap to Ask):
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {AI_QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendUserQuery(prompt)}
                  className="shrink-0 rounded-full border border-blush-border bg-blush/60 px-3 py-1 text-[11px] font-medium text-ink transition hover:bg-blush"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Message Feed */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3.5 overflow-y-auto bg-ivory/60 px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-ink text-cream rounded-br-sm"
                      : "border border-hairline bg-cream text-taupe rounded-bl-sm shadow-xs"
                  }`}
                >
                  <div className="space-y-1.5 whitespace-pre-line">
                    {msg.text.split("\n").map((line, i) => (
                      <p key={i}>{renderFormattedLine(line)}</p>
                    ))}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-hairline pt-2.5">
                      {msg.actions.map((action) => (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleActionClick(action)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                            action.type === "whatsapp"
                              ? "bg-emerald-700 text-white hover:bg-emerald-800"
                              : "border border-blush-border bg-blush/70 text-ink hover:bg-blush"
                          }`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-hairline bg-cream px-4 py-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (e.g. kaise book hoga, price, ATOMA1166)..."
              aria-label="Ask Atoma AI Concierge"
              className="flex-1 rounded-full border border-hairline bg-ivory px-4 py-2 text-xs text-ink placeholder:text-muted focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition hover:bg-taupe"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
