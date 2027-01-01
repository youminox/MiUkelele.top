import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: `Política de privacidad, cookies, Google AdSense y tratamiento de datos en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#ece0d8]">
          Privacidad y Datos
        </span>
        <h1 className="ravel-h text-4xl sm:text-5xl">Política de Privacidad.</h1>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          El titular y responsable del tratamiento de datos de <strong>{SITE_DOMAIN}</strong> es{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>
          , con domicilio en {LEGAL_OWNER.address} y correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="text-2xl font-black text-[#100d0c]">1. Herramientas interactivas y micrófono</h2>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          El afinador interactivo de ukelele procesa el audio del micrófono exclusivamente en tiempo
          real dentro de tu propio navegador mediante Web Audio API. Nunca grabamos, almacenamos ni
          enviamos audio a servidores externos.
        </p>
        <h2 className="text-2xl font-black text-[#100d0c]">2. Chat de asistencia y preferencias locales</h2>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          Utilizamos almacenamiento local del navegador (`localStorage`) para recordar tu tienda de
          Amazon preferida (España o USA/Latam) y mantener la continuidad si utilizas voluntariamente
          el chat de consultas. Asimismo registramos eventos anónimos de clics salientes hacia Amazon
          con fines exclusivamente estadísticos.
        </p>
        <h2 className="text-2xl font-black text-[#100d0c]">3. Publicidad de Google AdSense y terceros</h2>
        <p className="text-base leading-relaxed text-[#100d0c]/88">
          Este sitio utiliza Google AdSense para mostrar anuncios relevantes. Google y sus socios
          pueden emplear cookies para personalizar anuncios según visitas previas. Puedes gestionar
          tus preferencias publicitarias desde la configuración de tu cuenta de Google o ejercer tus
          derechos de acceso, rectificación o supresión escribiendo a{" "}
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
