"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  fetchAmazonBundleES,
  fetchAmazonVariationsES,
  formatFetchedAtES,
  hasLiveEsPrice,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  compact?: boolean;
  showRank?: boolean;
}

interface ResolvedProductLive {
  item: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonLiveVariation[];
  dimensions: string[];
}

export default function AmazonLiveComparisonBlock({
  products,
  compact = false,
  showRank = true,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [resolvedMap, setResolvedMap] = useState<Record<number, ResolvedProductLive>>({});
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const productsKey = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || p.name}`).join("||"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setResolvedMap({});
      setFetchedAt(null);
      return;
    }

    let cancelled = false;

    async function hydrateES() {
      const asins = products
        .map((p) => p.asinES)
        .filter((a): a is string => Boolean(a && a.trim()));
      const queries = products
        .map((p) => (p.queryES || p.name || "").trim())
        .filter(Boolean);

      const bundle = await fetchAmazonBundleES({
        asins,
        searchQueries: queries,
        variationAsin: asins[0] || null,
      });
      if (cancelled) return;

      const nextMap: Record<number, ResolvedProductLive> = {};
      const primaryAsinsToCheckVariations: { idx: number; asin: string }[] = [];

      products.forEach((p, idx) => {
        const cleanAsin = p.asinES?.trim().toUpperCase();
        const q = (p.queryES || p.name || "").trim();
        const searchHits = bundle.searches[q] || [];
        let primary: AmazonLiveItem | null =
          (cleanAsin && bundle.items[cleanAsin]) ||
          searchHits.find((h) => h.in_stock && !h.is_out_of_stock) ||
          searchHits[0] ||
          null;

        const alternatives = searchHits.filter(
          (h) => h.asin && h.asin !== primary?.asin && h.in_stock && !h.is_out_of_stock
        );

        const initialVars =
          cleanAsin && cleanAsin === asins[0] ? bundle.variations : [];
        const initialDims =
          cleanAsin && cleanAsin === asins[0] ? bundle.dimensions : [];

        nextMap[idx] = {
          item: primary,
          alternatives,
          variations: initialVars,
          dimensions: initialDims,
        };

        if (
          primary?.asin &&
          initialVars.length === 0 &&
          primaryAsinsToCheckVariations.length < 2
        ) {
          primaryAsinsToCheckVariations.push({ idx, asin: primary.asin });
        }
      });

      setResolvedMap(nextMap);
      setFetchedAt(bundle.fetchedAt);

      if (primaryAsinsToCheckVariations.length > 0) {
        const varResults = await Promise.all(
          primaryAsinsToCheckVariations.map(async (entry) => ({
            idx: entry.idx,
            data: await fetchAmazonVariationsES(entry.asin),
          }))
        );
        if (cancelled) return;

        setResolvedMap((prev) => {
          const updated = { ...prev };
          for (const vr of varResults) {
            if (vr.data.variations.length > 1 && updated[vr.idx]) {
              updated[vr.idx] = {
                ...updated[vr.idx],
                variations: vr.data.variations,
                dimensions: vr.data.dimensions,
              };
            }
          }
          return updated;
        });
      }
    }

    hydrateES();
    return () => {
      cancelled = true;
    };
  }, [region, productsKey, products]);

  const anyLivePrice = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(resolvedMap).some((r) => hasLiveEsPrice(region, r.item));
  }, [region, resolvedMap]);

  const fetchedLabel = anyLivePrice ? formatFetchedAtES(fetchedAt) : "";

  if (!products || products.length === 0) return null;

  return (
    <div className="space-y-5">
      {products.length >= 2 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#100d0c]/12 bg-white/80 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/75">
            <span className="font-mono uppercase tracking-wider text-[#c8101a]">
              {region === "ES" ? "🇪🇸 Amazon España" : "🌎 Amazon USA / Latam"}
            </span>
            {anyLivePrice && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                Catálogo verificado en vivo
              </span>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Modo de visualización de productos"
            className="inline-flex rounded-full border border-[#100d0c]/15 bg-[#ece0d8] p-1 text-xs font-bold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        </div>
      )}

      {viewMode === "cards" || products.length < 2 ? (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const live = resolvedMap[idx];
            return (
              <AmazonProductCard
                key={prod.name}
                product={prod}
                rankIndex={showRank ? idx : undefined}
                compact={compact}
                region={region}
                liveItem={live?.item || null}
                liveAlternatives={live?.alternatives || []}
                liveVariations={live?.variations || []}
                liveDimensions={live?.dimensions || []}
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-[#100d0c] text-[#ece0d8]">
              <tr>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Especificaciones y Uso
                </th>
                {anyLivePrice && (
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Amazon.es
                  </th>
                )}
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {products.map((prod, idx) => {
                const live = resolvedMap[idx];
                const item = region === "ES" ? live?.item || null : null;
                const imgUrl = item?.image_medium_url || item?.image_large_url || null;
                const showPrice = hasLiveEsPrice(region, item);

                return (
                  <tr key={prod.name} className="align-middle hover:bg-[#f7efe9]">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {imgUrl && (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                            <img
                              src={imgUrl}
                              alt={prod.name}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {showRank && (
                              <span className="inline-flex rounded-full bg-[#100d0c] px-2 py-0.5 font-mono text-[10px] font-bold text-[#ece0d8]">
                                #{idx + 1}
                              </span>
                            )}
                            {prod.badge && (
                              <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#c8101a]">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                          <p className="font-black text-[#100d0c]">{prod.name}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-semibold text-[#0a2a9c]">{prod.bestFor}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {prod.sizeSpec && (
                          <span className="rounded-lg bg-[#f5ede7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                            {prod.sizeSpec}
                          </span>
                        )}
                        {prod.woodSpec && (
                          <span className="rounded-lg bg-[#f5ede7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                            {prod.woodSpec}
                          </span>
                        )}
                        {prod.tuningSpec && (
                          <span className="rounded-lg bg-[#f5ede7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                            {prod.tuningSpec}
                          </span>
                        )}
                      </div>
                    </td>

                    {anyLivePrice && (
                      <td className="px-4 py-4 whitespace-nowrap">
                        {showPrice && item?.price_display ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-base font-black text-[#100d0c]">
                                {item.price_display}
                              </span>
                              {item.list_price_display &&
                                item.list_price_display !== item.price_display && (
                                  <span className="text-xs text-[#100d0c]/45 line-through">
                                    {item.list_price_display}
                                  </span>
                                )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1">
                              {item.savings_percentage && item.savings_percentage > 0 ? (
                                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{item.savings_percentage}%
                                </span>
                              ) : null}
                              {item.is_out_of_stock ? (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                  Sin stock
                                </span>
                              ) : item.in_stock ? (
                                <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                  ✓ En stock
                                </span>
                              ) : null}
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#100d0c]/55">
                            Ver en Amazon.es
                          </span>
                        )}
                      </td>
                    )}

                    <td className="px-4 py-4 whitespace-nowrap">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={item?.asin || prod.asinES}
                        asinUS={prod.asinUS}
                        directUrl={item?.detail_page_url}
                        regionOverride={region}
                        label="Ver en Amazon"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-all hover:bg-[#a90c15]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {anyLivePrice && fetchedLabel && (
            <p className="border-t border-[#100d0c]/10 bg-[#faf6f3] px-4 py-2.5 text-[11px] text-[#100d0c]/65">
              Precios y disponibilidad de Amazon.es consultados el {fetchedLabel}. Sujetos a cambios
              en el momento de la compra.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
