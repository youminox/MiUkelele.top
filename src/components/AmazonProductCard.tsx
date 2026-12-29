"use client";

import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rankIndex?: number;
  compact?: boolean;
}

export default function AmazonProductCard({
  product,
  rankIndex,
  compact = false,
}: AmazonProductCardProps) {
  return (
    <article
      data-reveal=""
      className="group rounded-3xl border border-[#100d0c]/15 bg-white/85 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-xl sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {typeof rankIndex === "number" && (
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
                #{rankIndex + 1}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {product.priceRange && (
              <span className="inline-flex rounded-full bg-[#ece0d8] px-3 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="text-2xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-[26px]">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#0a2a9c]">Ideal para: {product.bestFor}</p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label="Ver en Amazon"
        />
      </div>

      {(product.sizeSpec || product.woodSpec || product.tuningSpec || product.scaleSpec) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.sizeSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Tamaño: {product.sizeSpec}
            </span>
          )}
          {product.woodSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Material: {product.woodSpec}
            </span>
          )}
          {product.tuningSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Afinación: {product.tuningSpec}
            </span>
          )}
          {product.scaleSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Escala: {product.scaleSpec}
            </span>
          )}
        </div>
      )}

      <p className="mt-4 text-[16px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      {!compact && product.keySpecs?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#100d0c]/12 bg-[#faf6f3] px-3 py-1 text-xs font-semibold text-[#100d0c]/80"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      {!compact && (product.pros?.length > 0 || product.cons?.length > 0) && (
        <div className="mt-5 grid gap-4 border-t border-[#100d0c]/10 pt-5 sm:grid-cols-2">
          {product.pros?.length > 0 && (
            <div className="rounded-2xl bg-[#0a2a9c]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Puntos fuertes
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.pros.map((pro) => (
                  <li key={pro} className="flex gap-2">
                    <span className="font-black text-[#0a2a9c]">✓</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.cons?.length > 0 && (
            <div className="rounded-2xl bg-[#c8101a]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                Aspectos a valorar
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.cons.map((con) => (
                  <li key={con} className="flex gap-2">
                    <span className="font-black text-[#c8101a]">–</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs text-[#100d0c]/60">
          Enlace directo geolocalizado · Disponibilidad y precio actualizado en Amazon
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label="Comprobar oferta"
        />
      </div>
    </article>
  );
}
