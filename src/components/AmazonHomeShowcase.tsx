"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  fetchAmazonBundleES,
  formatFetchedAtES,
  hasLiveEsPrice,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  id: string;
  badge: string;
  name: string;
  specs: string;
  highlight: string;
  reviewSlug: string;
  queryES: string;
  queryUS: string;
}

const FLAGSHIP_UKULELES: ShowcaseItem[] = [
  {
    id: "kala-ka-15s",
    badge: "Estándar Soprano 21\"",
    name: "Kala KA-15S Satin Mahogany",
    specs: "Soprano 21\" · Caoba satinada · Aquila Super Nylgut",
    highlight:
      "El referente mundial recomendado por escuelas y profesores para empezar con afinación fiable desde el primer día.",
    reviewSlug: "kala-ka-15s-ukelele-soprano-analisis-opiniones",
    queryES: "Kala KA-15S ukelele soprano",
    queryUS: "Kala KA-15S soprano ukulele",
  },
  {
    id: "cordoba-15cm",
    badge: "Mejor Concierto Caoba",
    name: "Cordoba 15CM Concierto",
    specs: "Concierto 23\" · Caoba + roseta abulón · 18 trastes",
    highlight:
      "Acabado de luthier con trastes espaciosos, proyección cálida y la mejor comodidad para acordes con cejilla.",
    reviewSlug: "cordoba-15cm-ukelele-concierto-analisis-opiniones",
    queryES: "Cordoba 15CM ukelele concierto",
    queryUS: "Cordoba 15CM concert ukulele",
  },
  {
    id: "enya-nova-u-23",
    badge: "Fibra de Carbono · Viaje",
    name: "Enya Nova U 23\" Concierto",
    specs: "Concierto 23\" · Fibra de carbono · Kit EVA incluido",
    highlight:
      "Inmune a la playa, calor y sequedad con cuerpo thinline, boca lateral orientada al músico y acción baja.",
    reviewSlug: "enya-nova-u-ukelele-fibra-carbono-analisis",
    queryES: "Enya Nova U 23 ukelele concierto fibra carbono",
    queryUS: "Enya Nova U 23 carbon fiber concert ukulele",
  },
  {
    id: "kala-ka-15t",
    badge: "Top Tenor 26\" & Low-G",
    name: "Kala KA-15T Satin Mahogany",
    specs: "Tenor 26\" · Escala 17\" · Ideal manos grandes",
    highlight:
      "Mayor volumen, graves más profundos y comodidad superior para fingerpicking, punteos y afinación Low-G.",
    reviewSlug: "kala-ka-15t-ukelele-tenor-analisis-opiniones",
    queryES: "Kala KA-15T ukelele tenor",
    queryUS: "Kala KA-15T tenor ukulele",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [liveByQuery, setLiveByQuery] = useState<Record<string, AmazonLiveItem[]>>({});
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") {
      setLiveByQuery({});
      setFetchedAt(null);
      return;
    }
    let cancelled = false;
    fetchAmazonBundleES({
      searchQueries: FLAGSHIP_UKULELES.map((u) => u.queryES),
    }).then((res) => {
      if (cancelled) return;
      setLiveByQuery(res.searches);
      setFetchedAt(res.fetchedAt);
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyLivePrice =
    region === "ES" &&
    FLAGSHIP_UKULELES.some((u) => {
      const hits = liveByQuery[u.queryES] || [];
      const best = hits.find((h) => h.in_stock && !h.is_out_of_stock) || hits[0] || null;
      return hasLiveEsPrice(region, best);
    });

  const fetchedLabel = anyLivePrice ? formatFetchedAtES(fetchedAt) : "";

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 border-t border-[#100d0c]/10 bg-white py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              {region === "ES"
                ? "Selección Estrella · Amazon España"
                : "Selección Estrella · Amazon USA / Latam"}
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              4 ukeleles clave para acertar.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Los cuatro modelos de referencia que mejor resumen nuestro catálogo de soprano,
              concierto en caoba, fibra de carbono de viaje y tenor en Amazon.
            </p>
          </div>
          <Link href="/recomendador/" className="more">
            Comparar los 24 modelos en el Recomendador
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_UKULELES.map((item) => {
            const hits = region === "ES" ? liveByQuery[item.queryES] || [] : [];
            const live = hits.find((h) => h.in_stock && !h.is_out_of_stock) || hits[0] || null;
            const imgUrl =
              region === "ES" && !failedImgs[item.id]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const showPrice = hasLiveEsPrice(region, live);
            const isOut = region === "ES" && Boolean(live?.is_out_of_stock);
            const altInStock = isOut
              ? hits.find((h) => h.asin !== live?.asin && h.in_stock && !h.is_out_of_stock) || null
              : null;

            return (
              <article
                key={item.id}
                data-reveal=""
                className="flex flex-col justify-between rounded-[1.75rem] border border-[#100d0c]/15 bg-[#faf6f3] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:bg-white hover:shadow-xl"
              >
                <div>
                  {imgUrl && (
                    <a
                      href={live?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mb-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={item.name}
                        loading="lazy"
                        onError={() => setFailedImgs((prev) => ({ ...prev, [item.id]: true }))}
                        className="h-full w-full object-contain"
                      />
                    </a>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                      {item.badge}
                    </span>
                    {showPrice && live?.in_stock && !isOut && (
                      <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {showPrice && live?.savings_percentage && live.savings_percentage > 0 ? (
                      <span className="inline-flex rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        -{live.savings_percentage}%
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-xl font-black tracking-[-0.03em] text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-[#0a2a9c]">
                    {item.specs}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#100d0c]/82">
                    {item.highlight}
                  </p>

                  {showPrice && live?.price_display && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-2xl font-black text-[#100d0c]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="text-xs font-semibold text-[#100d0c]/45 line-through">
                            {live.list_price_display}
                          </span>
                        )}
                    </div>
                  )}

                  {isOut && (
                    <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950">
                      <p className="font-bold">⚠ Temporalmente sin stock</p>
                      {altInStock?.detail_page_url && (
                        <a
                          href={altInStock.detail_page_url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block font-bold text-[#c8101a] underline"
                        >
                          Ver alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-col gap-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    directUrl={live?.detail_page_url}
                    regionOverride={region}
                    label={showPrice ? "Ver oferta en Amazon" : "Ver precio en Amazon"}
                  />
                  <Link
                    href={`/${item.reviewSlug}/`}
                    className="text-center font-mono text-xs font-bold text-[#100d0c] underline decoration-[#c8101a] underline-offset-4 hover:text-[#c8101a]"
                  >
                    Leer análisis completo →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {anyLivePrice && fetchedLabel && (
          <p className="mt-6 text-xs text-[#100d0c]/60">
            Precios y disponibilidad de Amazon.es actualizados el {fetchedLabel}. Pueden variar en
            el momento de la compra.
          </p>
        )}
      </div>
    </section>
  );
}
