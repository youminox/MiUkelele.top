import type { Metadata } from "next";
import Link from "next/link";
import UkuleleChordFinder from "@/components/UkuleleChordFinder";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Buscador de Acordes de Ukelele con Audio (Cifrado Americano y Latino)",
  description:
    "Consulta diagramas claros de todos los acordes de ukelele en afinación G-C-E-A: mayores, menores, 7, maj7, sus4 y posiciones alternativas con audio real y modo zurdo.",
  alternates: { canonical: `${SITE_URL}/acordes/` },
};

export default function AcordesPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Diccionario Interactivo · 108 Combinaciones + Audio
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 62px)", lineHeight: 0.94 }}
          >
            Buscador de acordes de ukelele.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
            Selecciona cualquier nota raíz en cifrado americano o latino (Do–Si), explora
            posiciones abiertas y con cejilla, activa el modo zurdo y pulsa{" "}
            <strong>Escuchar acorde</strong> para comprobar que tu ukelele suena igual.
          </p>
        </header>

        <UkuleleChordFinder />

        <div className="flex flex-wrap gap-3">
          <Link href="/afinador/" className="btn">
            Abrir afinador online
          </Link>
          <Link
            href="/recomendador/"
            className="inline-flex min-h-[56px] items-center rounded-full border-2 border-[#100d0c] px-6 text-sm font-black text-[#100d0c] hover:bg-[#100d0c] hover:text-white"
          >
            Elegir mi ukelele ideal
          </Link>
        </div>
      </div>
    </section>
  );
}
