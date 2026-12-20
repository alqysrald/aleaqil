import { FormEvent, useState, useRef, useEffect } from "react";
import { Bot, X, Send, Phone, Loader2 } from "lucide-react";
import { COMPANY_INFO } from "../data/siteData";
import { WhatsAppIcon } from "./Icons";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  isError?: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    text: `أهلاً بك في شركة العاقل للتخطيط والتصميم والإشراف الهندسي (${COMPANY_INFO.supervision}).\nكيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن تصميم الفلل، المخططات الهندسية، الإشراف على البناء، أو تقدير متطلبات مشروعك.`,
  },
];

const QUICK_PROMPTS = [
  "كيف أبدأ بتصميم فيلا عصرية؟",
  "ما أهمية الإشراف الهندسي؟",
  "طرق التواصل مع المهندس عبدالعزيز",
];

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const historyForServer = messages
      .filter((m) => !m.isError && m.id !== "welcome")
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyForServer,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "assistant",
            text:
              data.error ||
              `تعذر الحصول على رد حالياً. يمكنك التواصل مباشرة عبر الرقم ${COMPANY_INFO.phone}.`,
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: `تعذر الاتصال بالخادم. يرجى المحاولة لاحقاً أو التواصل مباشرة على ${COMPANY_INFO.phone}.`,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {/* Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="المساعد الذكي لشركة العاقل"
          className="fixed bottom-20 left-3 right-3 sm:right-auto sm:left-5 sm:w-[375px] max-h-[75vh] z-50 bg-white rounded-3xl shadow-[0_18px_48px_rgba(0,26,102,0.32)] border border-[#022c8f]/15 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="navy-surface-gloss text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-[15px] font-black truncate">المساعد الذكي</div>
                <div className="text-[11px] text-sky-200 font-semibold truncate">
                  استشارات هندسية لشركة العاقل
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق المساعد الذكي"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f4f7fc] min-h-[240px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13.5px] font-medium leading-relaxed whitespace-pre-wrap shadow-xs ${
                    msg.role === "user"
                      ? "bg-[#002277] text-white rounded-br-sm"
                      : msg.isError
                      ? "bg-red-50 text-[#9c071b] border border-red-200 rounded-bl-sm"
                      : "bg-white text-[#0b1e4f] border border-[#022c8f]/10 rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-end">
                <div className="bg-white border border-[#022c8f]/10 rounded-2xl rounded-bl-sm px-4 py-2.5 inline-flex items-center gap-2 text-[13px] font-bold text-[#002277]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#c90d25]" />
                  <span>جارٍ إعداد الإجابة...</span>
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 2 && !loading && (
            <div className="px-3.5 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="text-[11.5px] font-bold text-[#002277] bg-[#eef4fc] hover:bg-[#dce8f9] px-2.5 py-1 rounded-full transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Direct contact strip inside chat */}
          <div className="px-3.5 py-1.5 bg-[#f8fafd] border-t border-slate-100 flex items-center justify-between text-[11.5px] font-bold shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="inline-flex items-center gap-1 text-[#002277] hover:text-[#c90d25]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr" className="tabular-nums">
                اتصال {COMPANY_INFO.phone}
              </span>
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#128c7e] hover:text-[#0c6c60]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>واتساب مباشر</span>
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#022c8f]/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك الهندسي هنا..."
              aria-label="سؤالك للمساعد الذكي"
              className="flex-1 h-10 px-3.5 rounded-full bg-[#eef3fa] border border-[#cbd7ea] text-[13.5px] font-semibold text-[#001d6e] focus:outline-none focus:border-[#022c8f]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="إرسال السؤال"
              className="w-10 h-10 rounded-full red-cta-gloss text-white flex items-center justify-center shrink-0 disabled:opacity-50"
            >
              <Send className="w-4 h-4 -scale-x-100" />
            </button>
          </form>
        </div>
      )}

      {/* FLOATING ACTION DOCK: Direct Call + WhatsApp + Smart AI Assistant */}
      <div className="fixed bottom-4 left-3.5 sm:left-5 z-40 flex items-center gap-2.5">
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          aria-label={`اتصال مباشر على ${COMPANY_INFO.phone}`}
          title={`اتصال مباشر: ${COMPANY_INFO.phone}`}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full red-cta-gloss text-white flex items-center justify-center border-2 border-white shadow-[0_8px_22px_rgba(185,12,34,0.4)] hover:scale-105 transition-transform"
        >
          <Phone className="w-5 h-5" />
        </a>

        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`تواصل مباشر عبر واتساب ${COMPANY_INFO.phone}`}
          title={`واتساب مباشر: ${COMPANY_INFO.phone}`}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center border-2 border-white shadow-[0_8px_22px_rgba(37,211,102,0.42)] hover:scale-105 transition-transform"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="فتح المساعد الذكي"
          className="h-11 sm:h-12 px-4 sm:px-5 rounded-full navy-surface-gloss text-white border-2 border-white shadow-[0_10px_24px_rgba(0,26,102,0.38)] inline-flex items-center gap-2 font-extrabold text-[13.5px] sm:text-[14px] hover:scale-[1.03] transition-transform whitespace-nowrap"
        >
          <Bot className="w-5 h-5 text-sky-200 shrink-0" />
          <span className="hidden xs:inline sm:inline">المساعد الذكي</span>
        </button>
      </div>
    </>
  );
}
