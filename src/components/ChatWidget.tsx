"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especializado en ukeleles de MiUkelele.top. Cuéntame si buscas tu primer ukelele soprano, concierto, tenor o barítono, dudas sobre afinación GCEA/Low-G, acordes, cuerdas Aquila/D'Addario o modelos en Amazon y te guío al instante.";

const INITIAL_SUGGESTIONS = [
  "¿Soprano, concierto o tenor para empezar desde cero?",
  "¿Kala KA-15C, Cordoba 15CM o Enya Nova U de fibra de carbono?",
  "¿Qué cuerdas Aquila o D'Addario mejoran el sonido de mi ukelele?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("miukelele-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("miukelele_visitor_id");
      if (!vid) {
        vid = `mu-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("miukelele_visitor_id", vid);
      }
      setVisitorId(vid);
      const savedSess = localStorage.getItem("miukelele_chat_session_id");
      if (savedSess) setSessionId(savedSess);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) {
          setSessionId(data.session_id);
          try {
            localStorage.setItem("miukelele_chat_session_id", data.session_id);
          } catch {
            // ignore
          }
        }
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestro Recomendador Interactivo en MiUkelele.top/recomendador/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, prueba nuestro Afinador Online (/afinador/), Buscador de Acordes (/acordes/) o Recomendador (/recomendador/).",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#100d0c] px-5 text-sm font-black text-[#ece0d8] shadow-2xl ring-2 ring-[#c8101a] transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a] hover:text-white"
          aria-label="Abrir asesor experto de ukeleles en línea"
        >
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#c8101a]" />
          <span>Asesor MiUkelele IA</span>
        </button>
      ) : (
        <div className="flex h-[520px] w-[min(92vw,390px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                Asesor Experto · MiUkelele.top
              </p>
              <p className="text-[11px] text-[#ece0d8]/70">
                Tamaños, acordes, afinación y modelos · Amazon ES/US
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#c8101a] text-white"
                      : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/10 bg-white px-4 py-2 text-xs font-bold text-[#100d0c]/60">
                  Consultando maderas, calibres y catálogo de Amazon...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Consulta tamaño, acorde o cuerdas..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-[#faf5f2] px-4 py-2 text-sm text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#c8101a] px-4 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
