"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import { formatFetchedAtES } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  subtitle?: string | null;
  url: string;
  image_url?: string | null;
  live?: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
  region?: AmazonRegion;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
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
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);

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
    return () => {
      window.removeEventListener(REGION_EVENT, onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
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
          region: currentRegion,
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
        const products: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, recommended_products: products },
        ]);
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
        <div className="flex h-[560px] w-[min(94vw,410px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                Asesor Experto · MiUkelele.top
              </p>
              <p className="text-[11px] text-[#ece0d8]/70">
                {region === "ES"
                  ? "Tamaños, acordes y catálogo Amazon.es"
                  : "Tamaños, acordes y catálogo Amazon USA/Latam"}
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
            {messages.map((m, idx) => {
              const prods = m.recommended_products || [];
              const firstLiveFetched = prods.find(
                (p) => (p.region || region) === "ES" && p.live && p.price_display && p.fetched_at
              )?.fetched_at;

              return (
                <div key={idx} className="space-y-2">
                  <div
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#c8101a] text-white"
                          : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && prods.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {prods.map((p, pIdx) => {
                        const prodRegion = p.region || region;
                        const showLivePrice =
                          prodRegion === "ES" && p.live === true && Boolean(p.price_display);
                        const imgKey = `${idx}-${pIdx}-${p.asin || p.title}`;
                        const showImg = Boolean(p.image_url && !failedImgs[imgKey]);

                        return (
                          <div
                            key={imgKey}
                            className="flex items-center gap-3 rounded-2xl border border-[#100d0c]/12 bg-white p-2.5 shadow-xs"
                          >
                            {showImg && p.image_url && (
                              <a
                                href={p.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#100d0c]/10 bg-white p-1"
                              >
                                <img
                                  src={p.image_url}
                                  alt={p.title}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImgs((prev) => ({ ...prev, [imgKey]: true }))
                                  }
                                  className="h-full w-full object-contain"
                                />
                              </a>
                            )}

                            <div className="min-w-0 flex-1 space-y-1">
                              {p.badge && (
                                <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                                  {p.badge}
                                </span>
                              )}
                              <p className="line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                {p.title}
                              </p>

                              {showLivePrice && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="text-xs font-black text-[#100d0c]">
                                    {p.price_display}
                                  </span>
                                  {p.list_price_display &&
                                    p.list_price_display !== p.price_display && (
                                      <span className="text-[11px] text-[#100d0c]/45 line-through">
                                        {p.list_price_display}
                                      </span>
                                    )}
                                  {p.savings_percentage && p.savings_percentage > 0 ? (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                                      -{p.savings_percentage}%
                                    </span>
                                  ) : null}
                                  {p.is_out_of_stock ? (
                                    <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                                      Sin stock
                                    </span>
                                  ) : p.in_stock ? (
                                    <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">
                                      ✓ En stock
                                    </span>
                                  ) : null}
                                </div>
                              )}

                              <div className="pt-0.5">
                                <a
                                  href={p.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
                                >
                                  <span>
                                    {showLivePrice
                                      ? "Ver oferta en Amazon.es"
                                      : prodRegion === "ES"
                                        ? "Ver en Amazon.es"
                                        : "Ver en Amazon.com"}
                                  </span>
                                  <span aria-hidden="true">↗</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {firstLiveFetched && (
                        <p className="px-1 text-[10px] text-[#100d0c]/55">
                          Amazon.es actualizado el {formatFetchedAtES(firstLiveFetched)}. Sujeto a
                          cambios.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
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
