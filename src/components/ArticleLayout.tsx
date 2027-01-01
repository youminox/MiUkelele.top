import Link from "next/link";
import type { ArticleCardDTO, ArticleData, ArticleTable } from "@/lib/types";
import { SUBTYPE_LABELS } from "@/lib/types";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";
import ReadingProgress from "@/components/ReadingProgress";

function stripStaticPriceColumns(table?: ArticleTable): ArticleTable | undefined {
  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return table;
  const keepIndices: number[] = [];
  table.headers.forEach((h, idx) => {
    const headerStr = String(h || "");
    const isExplicitPrice = /precio|franja de precio|coste|costo|presupuesto/i.test(headerStr);
    const hasCurrencyInCol =
      /(rango|aprox|orientativ)/i.test(headerStr) &&
      table.rows.some((r) => /[€$]|\bEUR\b|\bUSD\b/i.test(String(r?.[idx] || "")));
    if (!isExplicitPrice && !hasCurrencyInCol) {
      keepIndices.push(idx);
    }
  });
  if (keepIndices.length === table.headers.length) return table;
  return {
    ...table,
    headers: keepIndices.map((i) => table.headers[i]),
    rows: table.rows.map((r) => keepIndices.map((i) => r[i] ?? "")),
  };
}

interface ArticleLayoutProps {
  article: ArticleData;
  related: ArticleCardDTO[];
}

function slugifyHeading(text: string, idx: number): string {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `seccion-${idx + 1}`
  );
}

export default function ArticleLayout({ article, related }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const isTx = article.type === "transactional";
  const hasPhoto = Boolean(isTx && article.requiresImage && article.image);
  const cleanComparisonTable = stripStaticPriceColumns(article.comparisonTable);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (isTx && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-recomendados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Análisis de los mejores modelos en Amazon",
    });
  }
  (article.sections || []).forEach((s, idx) => {
    const id = s.id || slugifyHeading(s.heading, idx);
    tocItems.push({ id, label: s.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.name,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: cluster ? 3 : 2,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      mainEntityOfPage: canonicalUrl,
      ...(hasPhoto && article.image ? { image: `${SITE_URL}${article.image}` } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (isTx && article.products && article.products.length >= 2) {
    graph.push({
      "@type": "ItemList",
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
        }}
      />

      <article className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
        <div className="wrap">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[#100d0c]/65"
          >
            <Link href="/" className="hover:text-[#c8101a]">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-[#100d0c]">{article.primaryKeyword}</span>
          </nav>

          {/* Dual Header Template: Photo Variant (20 selected) vs Typographic Editorial Variant (280) */}
          <header
            className={`mt-6 rounded-[2rem] border border-[#100d0c]/15 p-6 sm:p-10 ${
              hasPhoto ? "bg-white/90" : "bg-[#100d0c] text-[#ece0d8]"
            }`}
          >
            <div className={hasPhoto ? "grid items-center gap-8 lg:grid-cols-12" : "max-w-4xl"}>
              <div className={hasPhoto ? "min-w-0 lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                        hasPhoto
                          ? "bg-[#100d0c] text-[#ece0d8]"
                          : "bg-[#c8101a] text-white"
                      }`}
                    >
                      {cluster.shortName}
                    </Link>
                  )}
                  <span
                    className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                      hasPhoto
                        ? "bg-[#c8101a]/12 text-[#c8101a]"
                        : "bg-white/12 text-[#ece0d8]"
                    }`}
                  >
                    {isTx && article.transactionalSubtype
                      ? SUBTYPE_LABELS[article.transactionalSubtype]
                      : "Guía Práctica"}
                  </span>
                  <span
                    className={`font-mono text-xs ${
                      hasPhoto ? "text-[#100d0c]/65" : "text-[#ece0d8]/70"
                    }`}
                  >
                    {article.readTime} · Actualizado {article.updatedAt}
                  </span>
                </div>

                <h1
                  className={`mt-5 font-black tracking-[-0.045em] ${
                    hasPhoto ? "text-[#100d0c]" : "text-white"
                  }`}
                  style={{ fontSize: "clamp(32px, 4.4vw, 58px)", lineHeight: 0.98 }}
                >
                  {article.title}
                </h1>

                <p
                  className={`mt-4 text-base leading-relaxed sm:text-lg ${
                    hasPhoto ? "text-[#100d0c]/80" : "text-[#ece0d8]/82"
                  }`}
                >
                  {article.metaDescription}
                </p>

                {article.ukuleleSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.ukuleleSpecBadge.size && (
                      <span className="rounded-xl bg-[#c8101a]/15 px-3 py-1 font-mono text-xs font-bold">
                        Tamaño: {article.ukuleleSpecBadge.size}
                      </span>
                    )}
                    {article.ukuleleSpecBadge.wood && (
                      <span className="rounded-xl bg-[#0a2a9c]/15 px-3 py-1 font-mono text-xs font-bold">
                        Material: {article.ukuleleSpecBadge.wood}
                      </span>
                    )}
                    {article.ukuleleSpecBadge.tuning && (
                      <span className="rounded-xl bg-black/15 px-3 py-1 font-mono text-xs font-bold">
                        Afinación: {article.ukuleleSpecBadge.tuning}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {hasPhoto && article.image && (
                <div className="min-w-0 lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl border border-[#100d0c]/15 bg-[#ece0d8] shadow-lg">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="aspect-[3/2] h-auto w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* Affiliate Transparency Notice */}
          <div className="mt-5 rounded-2xl border border-[#100d0c]/12 bg-white/70 px-5 py-3 text-xs leading-relaxed text-[#100d0c]/75">
            <strong>Transparencia editorial:</strong> Como Afiliado de Amazon, {SITE_DOMAIN} puede
            recibir una pequeña comisión si compras a través de nuestros enlaces directos a Amazon
            España o Amazon USA/Latam, sin ningún coste adicional para ti.{" "}
            <Link href="/aviso-afiliados-amazon/" className="font-bold underline hover:text-[#c8101a]">
              Más información
            </Link>
            .
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* Main Editorial Column */}
            <div className="min-w-0 space-y-10 lg:col-span-8">
              <section
                aria-label="Resumen y respuesta directa"
                className="rounded-3xl border-l-4 border-[#c8101a] bg-white p-6 shadow-sm sm:p-8"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  {isTx ? "Veredicto rápido y clave de compra" : "Respuesta directa"}
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-[#100d0c]">
                  {article.directAnswer}
                </p>
              </section>

              {cleanComparisonTable && cleanComparisonTable.rows?.length > 0 && (
                <section id="tabla-comparativa" className="scroll-mt-28">
                  <h2 className="ravel-h text-3xl sm:text-4xl">
                    {cleanComparisonTable.caption || "Tabla comparativa rápida."}
                  </h2>
                  <div className="mt-5 overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                      <thead className="bg-[#100d0c] text-[#ece0d8]">
                        <tr>
                          {cleanComparisonTable.headers.map((h) => (
                            <th key={h} className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#100d0c]/10">
                        {cleanComparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#f7efe9]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3.5 ${
                                  cIdx === 0 ? "font-black text-[#100d0c]" : "text-[#100d0c]/85"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {isTx && article.products && article.products.length > 0 && (
                <section id="modelos-recomendados" className="scroll-mt-28 space-y-6">
                  <h2 className="ravel-h text-3xl sm:text-4xl">
                    {article.transactionalSubtype === "single-product"
                      ? "Análisis del modelo y alternativas recomendadas."
                      : "Modelos seleccionados y análisis real."}
                  </h2>
                  <AmazonLiveComparisonBlock products={article.products} showRank />
                </section>
              )}

              {(article.sections || []).map((sec, idx) => {
                const secId = sec.id || slugifyHeading(sec.heading, idx);
                return (
                  <section key={secId} id={secId} className="scroll-mt-28 space-y-4">
                    {sec.level === 3 ? (
                      <h3 className="text-2xl font-black tracking-[-0.03em] text-[#100d0c]">
                        {sec.heading}
                      </h3>
                    ) : (
                      <h2 className="ravel-h text-3xl sm:text-4xl">{sec.heading}</h2>
                    )}

                    {(sec.paragraphs || []).map((p, pIdx) => (
                      <p key={pIdx} className="text-[17px] leading-[1.68] text-[#100d0c]/90">
                        {p}
                      </p>
                    ))}

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2.5 rounded-3xl border border-[#100d0c]/12 bg-white/80 p-6">
                        {sec.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex gap-3 text-[16px] leading-relaxed text-[#100d0c]/88"
                          >
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c8101a]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.callout && (
                      <div className="rounded-3xl border border-[#0a2a9c]/25 bg-[#0a2a9c]/[0.06] p-5">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                          {sec.callout.label}
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[#100d0c]/90">
                          {sec.callout.text}
                        </p>
                      </div>
                    )}

                    {(() => {
                      const cleanSecTable = stripStaticPriceColumns(sec.table);
                      if (!cleanSecTable || !cleanSecTable.rows?.length) return null;
                      return (
                        <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
                          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                            <thead className="bg-[#100d0c] text-[#ece0d8]">
                              <tr>
                                {cleanSecTable.headers.map((h) => (
                                  <th key={h} className="px-4 py-3 font-mono text-xs font-bold uppercase">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#100d0c]/10">
                              {cleanSecTable.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-[#f7efe9]">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-3 ${
                                        cIdx === 0 ? "font-black text-[#100d0c]" : "text-[#100d0c]/85"
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })()}
                  </section>
                );
              })}

              {!isTx && article.products && article.products.length > 0 && (
                <section className="space-y-5">
                  <h2 className="ravel-h text-3xl sm:text-4xl">
                    Equipo recomendado en Amazon para esta guía.
                  </h2>
                  <AmazonLiveComparisonBlock products={article.products} compact showRank={false} />
                </section>
              )}

              {article.buyersGuide && (
                <section
                  id="guia-de-compra"
                  className="scroll-mt-28 rounded-3xl border border-[#100d0c]/15 bg-white p-6 sm:p-8"
                >
                  <h2 className="ravel-h text-3xl sm:text-4xl">{article.buyersGuide.heading}</h2>
                  <div className="mt-4 space-y-4">
                    {article.buyersGuide.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-[17px] leading-[1.68] text-[#100d0c]/90">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              )}

              {article.faqs && article.faqs.length > 0 && (
                <section id="preguntas-frecuentes" className="scroll-mt-28 space-y-4">
                  <h2 className="ravel-h text-3xl sm:text-4xl">Preguntas frecuentes.</h2>
                  <div className="space-y-3">
                    {article.faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-2xl border border-[#100d0c]/15 bg-white p-5 open:border-[#c8101a]/50"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                          <span>{faq.question}</span>
                          <span className="text-[#c8101a] transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#100d0c]/85">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              <section className="rounded-3xl border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] sm:p-8">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff878e]">
                  Equipo Editorial y Verificación Acústica
                </p>
                <p className="mt-2 text-lg font-black text-white">
                  Revisado por el equipo de {SITE_DOMAIN} · Proyecto de{" "}
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="underline decoration-[#c8101a] underline-offset-4 hover:text-[#ff9da2]"
                  >
                    {LEGAL_OWNER.name}
                  </Link>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#ece0d8]/75">
                  Contrastamos escalas reales en pulgadas, maderas macizas frente a laminadas,
                  anchura de cejuela, calibres de cuerdas Aquila/D&apos;Addario y valoraciones
                  verificadas en Amazon España y USA/Latam.{" "}
                  <Link href="/sobre-nosotros/" className="font-bold text-white underline">
                    Ver metodología completa
                  </Link>
                  .
                </p>
              </section>
            </div>

            {/* Sidebar: TOC + Interactive Tools CTA + Related Published Articles */}
            <aside className="min-w-0 space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {tocItems.length > 0 && (
                  <div className="rounded-3xl border border-[#100d0c]/15 bg-white/90 p-6">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                      Índice del artículo
                    </p>
                    <ol className="mt-3 space-y-2 text-sm">
                      {tocItems.map((item, idx) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="flex gap-2 font-semibold text-[#100d0c]/85 transition-colors hover:text-[#c8101a]"
                          >
                            <span className="font-mono text-xs text-[#c8101a]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{item.label}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8]">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff878e]">
                    Herramientas Gratuitas
                  </p>
                  <p className="mt-2 text-xl font-black text-white">
                    Practica y elige tu ukelele al instante
                  </p>
                  <p className="mt-2 text-sm text-[#ece0d8]/75">
                    Usa nuestro afinador por micrófono, escucha cualquier acorde o filtra 24 modelos
                    reales según tu tamaño de mano y presupuesto.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <Link
                      href="/afinador/"
                      className="inline-flex items-center justify-center rounded-full bg-[#c8101a] px-4 py-2.5 text-sm font-black text-white transition-colors hover:bg-[#a90c15]"
                    >
                      Afinador Online G-C-E-A →
                    </Link>
                    <Link
                      href="/acordes/"
                      className="inline-flex items-center justify-center rounded-full border border-white/25 px-4 py-2.5 text-sm font-black text-white transition-colors hover:bg-white/10"
                    >
                      Buscador de Acordes con Audio
                    </Link>
                    <Link
                      href="/recomendador/"
                      className="inline-flex items-center justify-center rounded-full border border-white/25 px-4 py-2.5 text-sm font-black text-white transition-colors hover:bg-white/10"
                    >
                      Recomendador de Ukeleles
                    </Link>
                  </div>
                </div>

                {related.length > 0 && (
                  <div className="rounded-3xl border border-[#100d0c]/15 bg-white/90 p-6">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                      Guías Relacionadas
                    </p>
                    <ul className="mt-3 space-y-3">
                      {related.map((rel) => (
                        <li
                          key={rel.slug}
                          className="border-b border-[#100d0c]/10 pb-3 last:border-0 last:pb-0"
                        >
                          <Link
                            href={`/${rel.slug}/`}
                            className="block text-sm font-black leading-snug text-[#100d0c] transition-colors hover:text-[#c8101a]"
                          >
                            {rel.title}
                          </Link>
                          <span className="mt-1 block font-mono text-[11px] text-[#100d0c]/60">
                            {rel.type === "transactional" ? "Comparativa" : "Guía"} · {rel.readTime}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
