import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre Nosotros y Metodología Editorial",
  description: `Conoce la misión editorial y cómo evaluamos ukeleles, cuerdas, afinadores y accesorios en ${SITE_DOMAIN}, proyecto de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-4 font-black tracking-[-0.05em] text-white" style={{ fontSize: "clamp(34px, 5vw, 58px)", lineHeight: 0.94 }}>
            Sobre {SITE_DOMAIN} y cómo evaluamos cada instrumento.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/80">
            Proyecto editorial independiente propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicado a ayudar a principiantes y músicos hispanohablantes a
            aprender, afinar y elegir ukeleles reales sin caer en instrumentos defectuosos.
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 sm:p-10">
          <h2 className="ravel-h text-3xl">Criterios técnicos de análisis.</h2>
          <p className="text-base leading-relaxed text-[#100d0c]/88">
            Cada comparativa y reseña de producto en {SITE_DOMAIN} contrasta cinco pilares medibles:
            (1) precisión de escala y anchura de cejuela según el tamaño soprano, concierto, tenor o
            barítono; (2) construcción de tapa y fondo (madera maciza, laminada o compuesto de fibra
            de carbono); (3) estabilidad real de los clavijeros y calidad de las cuerdas de serie;
            (4) ergonomía de trastes y acción lista para tocar; y (5) disponibilidad comprobada y
            valoraciones de compradores reales en Amazon España y Amazon Estados Unidos/Latinoamérica.
          </p>
          <h2 className="ravel-h pt-2 text-3xl">Independencia y transparencia.</h2>
          <p className="text-base leading-relaxed text-[#100d0c]/88">
            Ninguna marca paga por aparecer en nuestros rankings. Financiamos nuestras herramientas
            interactivas gratuitas (/afinador/, /acordes/ y /recomendador/) y nuestra investigación
            mediante publicidad de Google AdSense y comisiones de Amazon Afiliados sin coste extra
            para ti. Ante cualquier consulta, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
