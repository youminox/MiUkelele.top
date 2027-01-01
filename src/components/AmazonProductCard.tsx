"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  formatFetchedAtES,
  hasLiveEsPrice,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rankIndex?: number;
  compact?: boolean;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  liveAlternatives?: AmazonLiveItem[];
  liveVariations?: AmazonLiveVariation[];
  liveDimensions?: string[];
}

export default function AmazonProductCard({
  product,
  rankIndex,
  compact = false,
  region: regionProp,
  liveItem = null,
  liveAlternatives = [],
  liveVariations = [],
  liveDimensions = [],
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionProp) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setDetectedRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  const region = regionProp || detectedRegion;
  const isES = region === "ES";

  const activeVariation =
    isES && selectedVarAsin
      ? liveVariations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const displayImage = isES
    ? activeVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [displayImage]);

  const activePriceDisplay = isES
    ? activeVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPrice = isES
    ? activeVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isES
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isES
    ? Boolean(activeVariation ? activeVariation.in_stock : liveItem?.in_stock)
    : false;
  const activeOutOfStock = isES
    ? Boolean(activeVariation ? activeVariation.is_out_of_stock : liveItem?.is_out_of_stock)
    : false;
  const activeUrl = isES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const showLivePrice = hasLiveEsPrice(region, { price_display: activePriceDisplay });
  const showVariations = isES && liveVariations.length > 1;
  const inStockAlternatives = isES
    ? liveAlternatives.filter((alt) => alt.in_stock && !alt.is_out_of_stock).slice(0, 2)
    : [];
  const fetchedLabel = showLivePrice ? formatFetchedAtES(liveItem?.fetched_at) : "";

  return (
    <article
      data-reveal=""
      className="group rounded-3xl border border-[#100d0c]/15 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-xl sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {displayImage && !imgFailed && (
          <a
            href={activeUrl || undefined}
            target={activeUrl ? "_blank" : undefined}
            rel={activeUrl ? "nofollow sponsored noopener noreferrer" : undefined}
            className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 shadow-xs sm:h-44 sm:w-44"
          >
            <img
              src={displayImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        )}

        <div className="min-w-0 flex-1 space-y-2.5">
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
                {showLivePrice && activeInStock && !activeOutOfStock && (
                  <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
                {showLivePrice && activeSavingsPct && activeSavingsPct > 0 ? (
                  <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    -{activeSavingsPct}%
                  </span>
                ) : null}
              </div>

              <h3 className="text-2xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-[26px]">
                {product.name}
              </h3>
              <p className="text-sm font-semibold text-[#0a2a9c]">Ideal para: {product.bestFor}</p>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              {showLivePrice && activePriceDisplay && (
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                    {activePriceDisplay}
                  </span>
                  {activeListPrice && activeListPrice !== activePriceDisplay && (
                    <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                      {activeListPrice}
                    </span>
                  )}
                </div>
              )}

              <AmazonButton
                queryES={product.queryES}
                queryUS={product.queryUS}
                asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
                asinUS={product.asinUS}
                directUrl={activeUrl}
                regionOverride={region}
                label={showLivePrice ? "Ver oferta en Amazon" : "Ver precio en Amazon"}
              />
            </div>
          </div>

          {showVariations && (
            <div className="pt-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/60">
                {liveDimensions.length > 0
                  ? `Opciones (${liveDimensions.join(" / ")})`
                  : "Variantes disponibles en Amazon.es"}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {liveVariations.slice(0, 6).map((v) => {
                  const isSelected = (activeVariation?.asin || liveItem?.asin) === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                        isSelected
                          ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8]"
                          : "border-[#100d0c]/15 bg-[#faf6f3] text-[#100d0c] hover:border-[#c8101a]"
                      }`}
                    >
                      {v.label}
                      {v.price_display ? ` · ${v.price_display}` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeOutOfStock && (
            <div className="mt-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
              <p className="text-xs font-black uppercase tracking-wider text-amber-900">
                ⚠ Temporalmente sin stock en Amazon.es
              </p>
              <p className="mt-1 text-xs text-amber-900/85">
                Este modelo concreto no tiene disponibilidad inmediata ahora mismo en Amazon España.
              </p>

              {inStockAlternatives.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-amber-200 pt-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                    Alternativas automáticas en stock ahora:
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {inStockAlternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={alt.detail_page_url || undefined}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || "Alternativa en stock"}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                            {alt.title || "Alternativa equivalente en Amazon.es"}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            {alt.price_display && (
                              <span className="font-mono text-xs font-black text-[#100d0c]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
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
          {showLivePrice && fetchedLabel
            ? `Precio y disponibilidad en Amazon.es actualizados el ${fetchedLabel}. Sujetos a cambios.`
            : "Enlace directo geolocalizado · Consulta precio y disponibilidad en Amazon"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          directUrl={activeUrl}
          regionOverride={region}
          label="Comprobar en Amazon"
        />
      </div>
    </article>
  );
}
