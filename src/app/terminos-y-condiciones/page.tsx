import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso",
  description: `Términos y condiciones de acceso y uso de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#ece0d8]">
          Condiciones de Uso
        </span>
        <h1 className="ravel-h text-4xl sm:text-5xl">Términos y Condiciones.</h1>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          El acceso y navegación por <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address} · {LEGAL_OWNER.email}), implica la aceptación de estos términos de
          uso.
        </p>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          Todos los artículos, guías, tablas comparativas, código y herramientas interactivas
          publicadas en {SITE_DOMAIN} tienen finalidad informativa y educativa. Aunque verificamos
          cuidadosamente especificaciones técnicas y disponibilidad en Amazon, las características
          finales, precios, garantías y envíos corresponden exclusivamente al fabricante o vendedor
          en la plataforma de destino.
        </p>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          Queda prohibida la reproducción masiva, extracción automatizada o republicación sin
          autorización expresa de {LEGAL_OWNER.name}. Para consultas sobre licencias o uso de
          contenidos, contacta en{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
      </div>
    </section>
  );
}
