import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Mapa del Sitio HTML — Todas las Categorías y Guías Activas",
  description: `Índice completo navegable de ${SITE_DOMAIN}: herramientas interactivas de ukelele, las 8 categorías principales y todas las guías activas publicadas.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Rastreo e Índice HTML
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 60px)", lineHeight: 0.94 }}
          >
            Mapa del sitio de {SITE_DOMAIN}.
          </h1>
          <p className="mt-4 max-w-3xl text-base text-[#ece0d8]/80">
            Acceso directo en un clic a nuestras herramientas interactivas, páginas legales, las 8
            categorías temáticas y los {published.length} artículos actualmente publicados.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Secciones Principales y Herramientas</h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#100d0c]/85">
              <li><Link href="/" className="hover:text-[#c8101a] hover:underline">Portada — MiUkelele.top</Link></li>
              <li><Link href="/afinador/" className="hover:text-[#c8101a] hover:underline">Afinador de Ukelele Online G-C-E-A</Link></li>
              <li><Link href="/acordes/" className="hover:text-[#c8101a] hover:underline">Buscador de Acordes de Ukelele con Audio</Link></li>
              <li><Link href="/recomendador/" className="hover:text-[#c8101a] hover:underline">Recomendador de Ukeleles por Tamaño y Presupuesto</Link></li>
              <li><Link href="/guias/" className="hover:text-[#c8101a] hover:underline">Archivo de Todas las Guías</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a] hover:underline">CARLOS EDEN LINGAN BORJA — Propietario y Fundador</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a] hover:underline">Sobre Nosotros y Metodología Editorial</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a] hover:underline">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a] hover:underline">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a] hover:underline">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-[#c8101a] hover:underline">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Categorías Temáticas</h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#100d0c]/85">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#c8101a] hover:underline">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-8">
          {CLUSTERS.map((c) => {
            const list = published.filter((a) => a.cluster === c.id);
            if (list.length === 0) return null;
            return (
              <div key={c.id} className="rounded-3xl border border-[#100d0c]/15 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl font-black text-[#100d0c]">
                    <Link href={`/categoria/${c.id}/`} className="hover:text-[#c8101a]">
                      {c.icon} {c.name}
                    </Link>
                  </h2>
                  <span className="rounded-full bg-[#ece0d8] px-3 py-0.5 font-mono text-xs font-bold">
                    {list.length} artículos activos
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug} className="text-sm">
                      <Link
                        href={`/${art.slug}/`}
                        className="font-semibold text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
