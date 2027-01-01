import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso Legal y Contacto",
  description: `Datos legales del titular de ${SITE_DOMAIN}: ${LEGAL_OWNER.name}, ${LEGAL_OWNER.address}, ${LEGAL_OWNER.email}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#ece0d8]">
          Titularidad y Contacto
        </span>
        <h1 className="ravel-h text-4xl sm:text-5xl">Aviso Legal y Contacto.</h1>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          En cumplimiento de las obligaciones de transparencia digital, se informa que el sitio web{" "}
          <strong>{SITE_DOMAIN}</strong> es propiedad de:
        </p>
        <ul className="space-y-2 rounded-2xl bg-[#f7efe9] p-6 text-sm font-semibold text-[#100d0c]">
          <li>
            <strong>Propietario Legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo Electrónico:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
          <li>
            <strong>Dominio:</strong> {SITE_DOMAIN}
          </li>
        </ul>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          Todas las marcas comerciales y nombres de modelos mencionados (como Kala, Makala, Cordoba,
          Enya, Flight, Ortega, Donner, Fender, Martin, Yamaha, Aquila, D&apos;Addario, Snark,
          Hercules, Shubb, Kyser, Oasis o MusicNomad) pertenecen a sus respectivos propietarios y se
          citan exclusivamente con fines descriptivos, comparativos e informativos.
        </p>
      </div>
      </div>
    </section>
  );
}
