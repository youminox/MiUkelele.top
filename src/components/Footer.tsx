import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#100d0c]/15 bg-[#100d0c] text-[#ece0d8]">
      <div className="wrap py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <Link
              href="/"
              className="inline-block text-3xl font-black tracking-[-0.06em] text-white"
            >
              MiUkelele<span className="text-[#c8101a]">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#ece0d8]/75">
              Plataforma en español para principiantes y aficionados al ukelele. Afinador
              interactivo online, buscador de acordes con audio, recomendador según tamaño y
              presupuesto, y comparativas de ukeleles soprano, concierto, tenor, barítono, cuerdas
              y accesorios en Amazon.
            </p>
            <p className="text-xs leading-relaxed text-[#ece0d8]/55">
              En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
              adscritas que cumplen los requisitos aplicables, sin coste adicional para el lector.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Categorías de Ukeleles y Accesorios
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="text-sm text-[#ece0d8]/80 transition-colors hover:text-white"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Herramientas y Transparencia Legal
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/afinador/" className="text-[#ece0d8]/85 hover:text-white">
                  Afinador Interactivo de Ukelele Online
                </Link>
              </li>
              <li>
                <Link href="/acordes/" className="text-[#ece0d8]/85 hover:text-white">
                  Buscador Interactivo de Acordes con Audio
                </Link>
              </li>
              <li>
                <Link href="/recomendador/" className="text-[#ece0d8]/85 hover:text-white">
                  Recomendador de Ukeleles por Tamaño y Presupuesto
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="text-[#ece0d8]/85 hover:text-white">
                  Todas las Guías y Comparativas
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="text-[#ece0d8]/85 hover:text-white">
                  Sobre Nosotros y Metodología Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="text-[#ece0d8]/85 hover:text-white">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="text-[#ece0d8]/85 hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="text-[#ece0d8]/85 hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="text-[#ece0d8]/85 hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="text-[#ece0d8]/85 hover:text-white">
                  Mapa del Sitio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-sm sm:flex-row sm:items-center">
          <p className="font-semibold text-[#ece0d8]">
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-black text-white underline decoration-[#c8101a] decoration-2 underline-offset-4 transition-colors hover:text-[#ff9da2]"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p className="text-xs text-[#ece0d8]/60">
            © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
