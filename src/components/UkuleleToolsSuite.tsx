"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TOOL_TAB_EVENT, type UkuleleToolTab } from "@/lib/chat-constants";
import UkuleleRecommender from "@/components/UkuleleRecommender";
import UkuleleInteractiveTuner from "@/components/UkuleleInteractiveTuner";
import UkuleleChordFinder from "@/components/UkuleleChordFinder";

export default function UkuleleToolsSuite({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [tab, setTab] = useState<UkuleleToolTab>("recomendador");

  useEffect(() => {
    const onTab = (ev: Event) => {
      const next = (ev as CustomEvent<{ tab?: UkuleleToolTab }>).detail?.tab;
      if (next === "recomendador" || next === "afinador" || next === "acordes") {
        setTab(next);
      }
    };
    window.addEventListener(TOOL_TAB_EVENT, onTab);
    return () => window.removeEventListener(TOOL_TAB_EVENT, onTab);
  }, []);

  const tabs: { id: UkuleleToolTab; label: string; href: string }[] = [
    { id: "recomendador", label: "🎸 Recomendador de Ukeleles", href: "/recomendador/" },
    { id: "afinador", label: "🎙️ Afinador Online G-C-E-A", href: "/afinador/" },
    { id: "acordes", label: "🎼 Buscador de Acordes", href: "/acordes/" },
  ];

  return (
    <section
      id="herramientas"
      className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
    >
      <div id="recomendador" className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Suite Interactiva Gratuita · Sin Registros
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Afina, toca y elige bien.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Usa nuestras tres herramientas musicales diseñadas para principiantes y aficionados:
              filtra modelos reales por tamaño y presupuesto, afina tu ukelele con micrófono o
              escucha cualquier acorde al instante.
            </p>
          </div>
          <Link href={`/${tab}/`} className="more">
            Abrir en pantalla completa
          </Link>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-3 text-sm font-black transition-all ${
                tab === t.id
                  ? "bg-[#c8101a] text-white shadow-md"
                  : "border border-[#100d0c]/20 bg-white text-[#100d0c] hover:border-[#c8101a]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Active Tool Panel */}
        <div className="mt-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8">
          {tab === "recomendador" && (
            <UkuleleRecommender publishedSlugs={publishedSlugs} embedded />
          )}
          {tab === "afinador" && <UkuleleInteractiveTuner embedded />}
          {tab === "acordes" && <UkuleleChordFinder embedded />}
        </div>
      </div>
    </section>
  );
}
