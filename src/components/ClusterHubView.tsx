import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/types";
import { SUBTYPE_LABELS } from "@/lib/types";
import type { ClusterDefinition } from "@/lib/site";

interface ClusterHubViewProps {
  cluster?: ClusterDefinition;
  title: string;
  description: string;
  articles: ArticleCardDTO[];
  basePath: string;
  currentPage: number;
  pageSize?: number;
}

export default function ClusterHubView({
  cluster,
  title,
  description,
  articles,
  basePath,
  currentPage,
  pageSize = 24,
}: ClusterHubViewProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize;
  const pageItems = articles.slice(start, start + pageSize);

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap">
        <nav
          aria-label="Ruta de navegación"
          className="flex items-center gap-2 font-mono text-xs font-semibold text-[#100d0c]/65"
        >
          <Link href="/" className="hover:text-[#c8101a]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#100d0c]">{cluster ? cluster.shortName : "Guías"}</span>
        </nav>

        <div className="mt-6 rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            {cluster ? `${cluster.icon} Categoría Especializada` : "Archivo Editorial Completo"}
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5.2vw, 66px)", lineHeight: 0.94 }}
          >
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#ece0d8]/80">
            {description}
          </p>
          <p className="mt-4 font-mono text-xs text-[#ff878e]">
            {articles.length} artículos publicados activos · Página {safePage} de {totalPages}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              data-reveal=""
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
            >
              {item.requiresImage && item.image && (
                <div className="overflow-hidden bg-[#e0d4ce]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      item.type === "transactional"
                        ? "bg-[#c8101a]/12 text-[#c8101a]"
                        : "bg-[#0a2a9c]/10 text-[#0a2a9c]"
                    }`}
                  >
                    {item.type === "transactional" && item.transactionalSubtype
                      ? SUBTYPE_LABELS[item.transactionalSubtype]
                      : "Guía Práctica"}
                  </span>
                  <span className="font-mono text-[11px] text-[#100d0c]/55">{item.readTime}</span>
                </div>

                <h2 className="mt-3 text-xl font-black leading-snug tracking-[-0.03em] text-[#100d0c] transition-colors group-hover:text-[#c8101a]">
                  {item.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#100d0c]/75 line-clamp-3">
                  {item.metaDescription}
                </p>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-black text-[#c8101a]">
                  Leer guía completa →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de artículos"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? basePath : `${basePath}?page=${safePage - 1}`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                ← Anterior
              </Link>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? basePath : `${basePath}?page=${p}`}
                aria-current={p === safePage ? "page" : undefined}
                className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-black ${
                  p === safePage
                    ? "bg-[#c8101a] text-white"
                    : "border border-[#100d0c]/20 bg-white text-[#100d0c] hover:border-[#c8101a]"
                }`}
              >
                {p}
              </Link>
            ))}

            {safePage < totalPages && (
              <Link
                href={`${basePath}?page=${safePage + 1}`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-sm font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
