import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso de Afiliados de Amazon",
  description: `Información de transparencia sobre el Programa de Afiliados de Amazon en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-white">
          Transparencia Comercial
        </span>
        <h1 className="ravel-h text-4xl sm:text-5xl">Aviso de Afiliados de Amazon.</h1>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          <strong>{SITE_DOMAIN}</strong>, sitio web propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y en el Programa de
          Afiliados de Amazon Services LLC (Amazon.com), programas diseñados para ofrecer a los
          sitios web un modo de obtener comisiones mediante enlaces publicitarios hacia Amazon.es y
          Amazon.com.
        </p>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          <strong>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
            adscritas que cumplen los requisitos aplicables.
          </strong>{" "}
          El precio del producto en Amazon no varía ni sufre ningún recargo para el comprador por
          acceder mediante nuestros enlaces. Todos los precios, ofertas y disponibilidad dependen
          exclusivamente de Amazon en el momento de la compra.
        </p>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          Todos los enlaces hacia Amazon están marcados con los atributos{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> en cumplimiento estricto de las directrices
          de Google Search Essentials y el Acuerdo Operativo de Amazon Afiliados.
        </p>
      </div>
      </div>
    </section>
  );
}
