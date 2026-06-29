import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessagesSquare, X, Send, Sparkles, BookOpen } from "lucide-react";
import { API } from "@/lib/api";
import { getSessionId } from "@/lib/storage";

const GENERAL_SUGGESTIONS = [
  "Apa pesan utama Surah Al-Ma'un?",
  "Jelaskan keutamaan menuntut ilmu",
  "Apa itu tadabbur Al-Qur'an?",
];

const materialSuggestions = (title) => [
  `Ringkas inti dari "${title}"`,
  "Apa poin terpenting dari materi ini?",
  "Beri contoh penerapannya dalam kehidupan",
];

export default function AITutor() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [material, setMaterial] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    const setMat = (e) => setMaterial(e.detail || null);
    const clearMat = () => setMaterial(null);
    window.addEventListener("qh-open-tutor", openHandler);
    window.addEventListener("qh-set-material", setMat);
    window.addEventListener("qh-clear-material", clearMat);
    return () => {
      window.removeEventListener("qh-open-tutor", openHandler);
      window.removeEventListener("qh-set-material", setMat);
      window.removeEventListener("qh-clear-material", clearMat);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  // Fresh conversation per material context
  useEffect(() => {
    setMessages([]);
  }, [material?.id]);

  const send = async (text) => {
    const message = (text ?? input).trim();
    if (!message || streaming) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: message }, { role: "assistant", content: "" }]);
    setStreaming(true);

    try {
      const res = await fetch(`${API}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: getSessionId() + (material ? `:${material.id}` : ""),
          message,
          material_id: material ? material.id : null,
        }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop();
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const data = trimmed.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            if (parsed.content) {
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = {
                  role: "assistant",
                  content: copy[copy.length - 1].content + parsed.content,
                };
                return copy;
              });
            } else if (parsed.error) {
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = {
                  role: "assistant",
                  content: "Maaf, terjadi kendala. Coba lagi sebentar ya.",
                };
                return copy;
              });
            }
          } catch (e) {
            /* ignore partial */
          }
        }
      }
    } catch (e) {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "Maaf, koneksi terganggu. Coba lagi ya.",
        };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      <button
        data-testid="ai-tutor-fab"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 grid place-items-center w-14 h-14 rounded-full bg-emerald text-gold shadow-lg shadow-emerald/30 hover:bg-emerald-hover hover:scale-105 transition-all"
        aria-label="Buka AI Tutor"
      >
        {open ? <X size={24} /> : <MessagesSquare size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            data-testid="ai-tutor-panel"
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] h-[560px] max-h-[75vh] flex flex-col rounded-2xl overflow-hidden border border-border shadow-2xl bg-white"
          >
            {/* Header */}
            <div className="bg-emerald text-white px-5 py-4 flex items-center gap-3">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-gold/20 text-gold">
                <Sparkles size={18} />
              </span>
              <div className="min-w-0">
                <p className="font-serif font-semibold leading-tight">AI Tutor</p>
                <p className="text-[11px] text-white/60 truncate">
                  {material ? (
                    <span className="inline-flex items-center gap-1">
                      <BookOpen size={11} /> Membahas: {material.title}
                    </span>
                  ) : (
                    "claude-sonnet-4.6 · siap membantu"
                  )}
                </p>
              </div>
            </div>

            {material && (
              <div
                data-testid="ai-context-chip"
                className="bg-gold/15 text-emerald px-4 py-2 text-xs border-b border-border flex items-center gap-2"
              >
                <BookOpen size={13} className="text-gold shrink-0" />
                <span className="truncate">
                  Siap menjawab pertanyaan tentang materi ini.
                </span>
              </div>
            )}

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-alabaster">
              {messages.length === 0 && (
                <div className="text-center mt-6">
                  <p className="font-arabic text-2xl text-gold leading-loose" dir="rtl">
                    أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ
                  </p>
                  <p className="text-sm text-muted-foreground mt-3 mb-5">
                    {material
                      ? `Tanyakan apa saja tentang "${material.title}".`
                      : "Tanyakan apa saja seputar Al-Qur'an, hadits, dan ajaran Islam."}
                  </p>
                  <div className="space-y-2">
                    {(material ? materialSuggestions(material.title) : GENERAL_SUGGESTIONS).map((s) => (
                      <button
                        key={s}
                        data-testid="ai-suggestion"
                        onClick={() => send(s)}
                        className="block w-full text-left text-sm px-4 py-2.5 rounded-xl bg-white border border-border hover:border-gold hover:text-emerald transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    data-testid={`chat-message-${m.role}`}
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-sand text-ink rounded-tr-sm"
                        : "bg-emerald text-white rounded-tl-sm"
                    }`}
                  >
                    {m.content ||
                      (streaming && i === messages.length - 1 ? (
                        <span className="inline-flex gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-soft" />
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-soft" style={{ animationDelay: "0.2s" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-soft" style={{ animationDelay: "0.4s" }} />
                        </span>
                      ) : null)}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="p-3 border-t border-border bg-white flex items-center gap-2"
            >
              <input
                data-testid="ai-chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tulis pertanyaanmu..."
                className="flex-1 bg-sand rounded-full px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                data-testid="ai-chat-submit"
                disabled={streaming || !input.trim()}
                className="grid place-items-center w-10 h-10 rounded-full bg-emerald text-gold hover:bg-emerald-hover transition-colors disabled:opacity-40"
              >
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
