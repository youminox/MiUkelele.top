import type { Metadata } from "next";
import Link from "next/link";
import UkuleleInteractiveTuner from "@/components/UkuleleInteractiveTuner";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Afinador de Ukelele Online con Micrófono (G-C-E-A, Low-G y Barítono)",
  description:
    "Afina tu ukelele soprano, concierto, tenor, barítono o guitalele gratis online con micrófono en tiempo real y tonos acústicos de referencia (Sol-Do-Mi-La / G-C-E-A).",
  alternates: { canonical: `${SITE_URL}/afinador/` },
};

export default function AfinadorPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Herramienta Musical Gratuita · Web Audio API
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 62px)", lineHeight: 0.94 }}
          >
            Afinador de ukelele online.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
            Activa el micrófono de tu móvil u ordenador para afinar al centésimo en{" "}
            <strong>G-C-E-A (Sol-Do-Mi-La)</strong>, <strong>Low-G</strong>,{" "}
            <strong>Barítono (D-G-B-E)</strong> o <strong>Guitalele</strong>, o pulsa cada cuerda
            para afinar de oído con tonos acústicos puros a 440 Hz.
          </p>
        </header>

        <UkuleleInteractiveTuner />

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/acordes/"
            className="rounded-3xl border border-[#100d0c]/15 bg-white p-6 transition-all hover:border-[#c8101a]"
          >
            <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">Siguiente paso</p>
            <p className="mt-1 text-xl font-black text-[#100d0c]">
              Buscador Interactivo de Acordes →
            </p>
            <p className="mt-1 text-sm text-[#100d0c]/75">
              Practica C, G, Am, F, E y Bb con diagramas SVG claros y sonido real en {SITE_DOMAIN}.
            </p>
          </Link>
          <Link
            href="/recomendador/"
            className="rounded-3xl border border-[#100d0c]/15 bg-white p-6 transition-all hover:border-[#c8101a]"
          >
            <p className="font-mono text-xs font-bold uppercase text-[#0a2a9c]">¿Buscas instrumento?</p>
            <p className="mt-1 text-xl font-black text-[#100d0c]">
              Recomendador de Ukeleles →
            </p>
            <p className="mt-1 text-sm text-[#100d0c]/75">
              Filtra Kala, Cordoba, Enya, Flight y Donner por tamaño, nivel y presupuesto.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
