import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelUkuleleScrollFilm from "@/components/home/RavelUkuleleScrollFilm";
import RavelUkuleleShowcaseSection from "@/components/home/RavelUkuleleShowcaseSection";
import UkuleleToolsSuite from "@/components/UkuleleToolsSuite";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Ukeleles, Afinador Online, Acordes y Comparativas`,
  description:
    "Plataforma en español para principiantes y aficionados al ukelele: afinador interactivo G-C-E-A, buscador de acordes con audio, recomendador según tamaño y presupuesto y comparativas reales de Kala, Cordoba, Enya, Flight, Donner, cuerdas Aquila y accesorios en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Ukeleles, Afinador Online, Acordes y Comparativas Amazon`,
    description:
      "Afina tu ukelele online, busca acordes con audio y compara modelos reales de Kala, Cordoba, Enya, Flight y Donner en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué tamaño de ukelele conviene más para empezar desde cero: soprano, concierto o tenor?",
    a: "Para la mayoría de adultos y jóvenes, el ukelele de concierto (23 pulgadas) es el punto dulce: ofrece más separación entre trastes que el soprano, mantiene el timbre alegre tradicional y proyecta mayor volumen. El soprano (21\") es ideal para niños o viajeros que buscan compacidad máxima, mientras que el tenor (26\") destaca en manos grandes, fingerpicking y afinación Low G.",
  },
  {
    q: "¿Cuál es la afinación estándar de un ukelele soprano, concierto y tenor?",
    a: "Los tres tamaños utilizan exactamente la misma afinación estándar G-C-E-A (Sol4 392 Hz, Do4 261,6 Hz, Mi4 329,6 Hz, La4 440 Hz), donde la 4ª cuerda (Sol) es más aguda que la 3ª (Do). Solo el ukelele barítono cambia a D-G-B-E (Re-Sol-Si-Mi), igual que las cuatro primeras cuerdas de una guitarra.",
  },
  {
    q: "¿Por qué se desafina constantemente un ukelele nuevo durante los primeros días?",
    a: "Las cuerdas de nylon, Nylgut o fluorocarbono son elásticas y tardan entre 3 y 7 días en asentarse por completo. Es totalmente normal afinarlo varias veces por sesión al principio; puedes acelerar el proceso tirando suavemente de cada cuerda hacia arriba sobre la boca y reafinándola 4 o 5 veces seguidas.",
  },
  {
    q: "¿Vale la pena un ukelele de fibra de carbono como el Enya Nova U frente a uno de madera?",
    a: "Si vas a llevarlo a la playa, de viaje, en el coche o vives en zonas con humedad extrema o calefacción muy seca, un modelo de fibra de carbono como el Enya Nova U es prácticamente indestructible y mantiene su acción intacta. Si buscas el timbre más cálido y orgánico en casa o estudio, una tapa de caoba, abeto o koa maciza (Cordoba, Kala, Enya EUC-25D) ofrece armónicos más ricos.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Ukulele Acoustic Film (700svh) + Fixed Rosette Rail */}
      <RavelUkuleleScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Acoustic String */}
      <RavelUkuleleShowcaseSection />

      {/* 3. Interactive Suite: Recommender + Live Mic Tuner + Audio Chord Finder */}
      <UkuleleToolsSuite publishedSlugs={publishedSlugs} />

      {/* 3.5. Live Amazon ES Showcase (Strict Hybrid Mode, 4 Flagship Ukuleles) */}
      <AmazonHomeShowcase />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de Kala KA-15S, Cordoba 15CM, Enya Nova U, Donner DUC-1, Kala KA-15T,
                  Cordoba 20TM, Yamaha GL1, cuerdas Aquila, afinadores, cejillas, fundas y
                  humidificadores en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="inline-flex w-fit rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                      {item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                    <h3 className="mt-2.5 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] transition-colors group-hover:text-[#c8101a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#100d0c]/72 line-clamp-3">
                      {item.metaDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#c8101a]">
                      Ver comparativa →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Clusters Hub Explorer */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Arquitectura Temática · 8 Categorías
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora por categoría.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Desde tu primer ukelele soprano o concierto hasta cuerdas Low-G, cejillas precisas,
              soportes seguros para la madera y mantenimiento acústico profesional.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => {
              const activeCount = countByCluster.get(c.id) || 0;
              return (
                <Link
                  key={c.id}
                  href={`/categoria/${c.id}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl" aria-hidden="true">
                        {c.icon}
                      </span>
                      <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#100d0c]">
                        {activeCount} activas
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-black leading-tight tracking-[-0.03em] text-[#100d0c] group-hover:text-[#c8101a]">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                      {c.description}
                    </p>
                  </div>
                  <span className="mt-5 font-mono text-xs font-bold text-[#c8101a]">
                    Explorar categoría →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Informational Guides (Google Trends Learning & Care) */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#7a4a00] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Aprendizaje, Afinación y Mantenimiento
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Guías prácticas en tendencia.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Manuales claros sobre afinación G-C-E-A, acordes difíciles como Mi y Si bemol,
                  rasgueo calipso, cambio de cuerdas y cuidado de maderas.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff878e]">
                      Guía Práctica · {info.readTime}
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug text-white group-hover:text-[#ff9da2]">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#ece0d8]/75 line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <span className="mt-5 font-mono text-xs font-bold text-[#ff878e]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. E-E-A-T Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-white py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Metodología Editorial E-E-A-T
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">
              Cómo evaluamos cada ukelele.
            </h2>
            <p className="text-base leading-relaxed text-[#100d0c]/82">
              En <strong>{SITE_DOMAIN}</strong> evitamos fichas copiadas y modelos de juguete que
              jamás mantienen la afinación. Analizamos la escala real, anchura de cejuela, calidad
              de los trastes, estabilidad de los clavijeros, cuerdas montadas de fábrica y opiniones
              verificadas en Amazon España y USA/Latinoamérica.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/sobre-nosotros/" className="btn">
                Ver metodología
              </Link>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="inline-flex min-h-[56px] items-center rounded-full border-2 border-[#100d0c] px-6 text-sm font-black text-[#100d0c] hover:bg-[#100d0c] hover:text-white"
              >
                Sobre el fundador
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Preguntas frecuentes de portada
            </p>
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#100d0c]/15 bg-[#faf6f3] p-5 open:border-[#c8101a]/55 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                  <span>{faq.q}</span>
                  <span className="text-[#c8101a] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/82">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
