"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  UKULELE_CATALOG,
  type UkuleleBudget,
  type UkuleleLevel,
  type UkuleleSize,
  type UkuleleUse,
} from "@/lib/ukulele-tools-data";
import AmazonButton from "@/components/AmazonButton";

interface UkuleleRecommenderProps {
  publishedSlugs?: string[];
  embedded?: boolean;
}

export default function UkuleleRecommender({
  publishedSlugs = [],
  embedded = false,
}: UkuleleRecommenderProps) {
  const [sizeFilter, setSizeFilter] = useState<UkuleleSize | "todos">("todos");
  const [levelFilter, setLevelFilter] = useState<UkuleleLevel | "todos">("todos");
  const [useFilter, setUseFilter] = useState<UkuleleUse | "todos">("todos");
  const [budgetFilter, setBudgetFilter] = useState<UkuleleBudget | "todos">("todos");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const filtered = useMemo(() => {
    return UKULELE_CATALOG.filter((m) => {
      if (sizeFilter !== "todos" && m.size !== sizeFilter) return false;
      if (levelFilter !== "todos" && !m.levels.includes(levelFilter)) return false;
      if (useFilter !== "todos" && !m.uses.includes(useFilter)) return false;
      if (budgetFilter !== "todos" && m.budget !== budgetFilter) return false;
      return true;
    });
  }, [sizeFilter, levelFilter, useFilter, budgetFilter]);

  const resetFilters = () => {
    setSizeFilter("todos");
    setLevelFilter("todos");
    setUseFilter("todos");
    setBudgetFilter("todos");
  };

  return (
    <div className={embedded ? "" : "rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8"}>
      {/* Filter Controls */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
            1. Tamaño / Manos
          </label>
          <select
            value={sizeFilter}
            onChange={(e) => setSizeFilter(e.target.value as UkuleleSize | "todos")}
            className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf6f3] px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="todos">Todos los tamaños</option>
            <option value="soprano">Soprano 21&quot; (Niños / Clásico)</option>
            <option value="concierto">Concierto 23&quot; (Más versátil)</option>
            <option value="tenor">Tenor 26&quot; (Manos grandes / Solista)</option>
            <option value="baritono">Barítono 30&quot; (Guitarristas DGBE)</option>
            <option value="hibrido">Híbridos (Guitalele / Banjolele / U-Bass)</option>
          </select>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
            2. Experiencia
          </label>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as UkuleleLevel | "todos")}
            className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf6f3] px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="todos">Cualquier nivel</option>
            <option value="principiante">Principiante (Desde cero)</option>
            <option value="intermedio">Intermedio (Mejor sonido)</option>
            <option value="avanzado">Avanzado / Profesional</option>
          </select>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
            3. Uso principal
          </label>
          <select
            value={useFilter}
            onChange={(e) => setUseFilter(e.target.value as UkuleleUse | "todos")}
            className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf6f3] px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="todos">Cualquier entorno</option>
            <option value="casa">Casa, estudio y aprendizaje</option>
            <option value="viaje">Viaje, playa y clima extremo</option>
            <option value="fingerpicking">Fingerpicking y punteos</option>
            <option value="escenario">Escenario y amplificación</option>
          </select>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
            4. Presupuesto
          </label>
          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value as UkuleleBudget | "todos")}
            className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf6f3] px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="todos">Todos los presupuestos</option>
            <option value="economico">Económico (&lt; 80 € / $80)</option>
            <option value="medio">Calidad-Precio (80–140 € / $)</option>
            <option value="pro">Gama Media-Alta (&gt; 140 € / $)</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-mono font-bold text-[#100d0c]/75">
          Mostrando <span className="text-[#c8101a]">{filtered.length}</span> de{" "}
          {UKULELE_CATALOG.length} modelos verificados en Amazon
        </p>
        {(sizeFilter !== "todos" ||
          levelFilter !== "todos" ||
          useFilter !== "todos" ||
          budgetFilter !== "todos") && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-bold text-[#c8101a] underline"
          >
            Restablecer filtros
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-[#100d0c]/15 bg-[#f7efe9] p-8 text-center">
          <p className="text-lg font-black text-[#100d0c]">
            Ningún modelo exacto combina todos esos filtros simultáneamente.
          </p>
          <p className="mt-2 text-sm text-[#100d0c]/75">
            Prueba ampliar el rango de presupuesto o el tamaño para ver las alternativas más cercanas.
          </p>
          <button type="button" onClick={resetFilters} className="btn mt-5">
            Ver todos los modelos
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, 9).map((m) => (
            <article
              key={m.id}
              className="flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-[#faf6f3] p-5 transition-all hover:border-[#c8101a]/50 hover:bg-white hover:shadow-lg"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#ece0d8]">
                    {m.sizeLabel}
                  </span>
                  <span className="rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#c8101a]">
                    {m.priceRangeES} · {m.priceRangeUS}
                  </span>
                  {m.includesKit && (
                    <span className="rounded-full bg-[#0a2a9c]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0a2a9c]">
                      Incluye Kit
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-black tracking-[-0.03em] text-[#100d0c]">
                  {m.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#100d0c]/65">
                  {m.wood} · Escala {m.scaleInches} · {m.tuning}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#100d0c]/85">{m.highlight}</p>

                <ul className="mt-3 space-y-1 text-xs text-[#100d0c]/80">
                  {m.pros.map((pro) => (
                    <li key={pro} className="flex gap-1.5">
                      <span className="font-black text-[#0a2a9c]">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-[#100d0c]/10 pt-4">
                <AmazonButton
                  queryES={m.queryES}
                  queryUS={m.queryUS}
                  label="Ver precio en Amazon"
                />
                {publishedSet.has(m.reviewSlug) && (
                  <Link
                    href={`/${m.reviewSlug}/`}
                    className="text-center text-xs font-black text-[#100d0c] underline decoration-[#c8101a] underline-offset-4 hover:text-[#c8101a]"
                  >
                    Leer análisis completo →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
