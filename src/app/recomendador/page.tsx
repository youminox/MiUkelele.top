import type { Metadata } from "next";
import UkuleleRecommender from "@/components/UkuleleRecommender";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Recomendador de Ukeleles por Tamaño, Experiencia y Presupuesto",
  description:
    "Encuentra tu ukelele ideal en Amazon filtrando más de 22 modelos reales de Kala, Cordoba, Enya, Flight, Donner, Lohanu, Fender, Martin y Yamaha según tus manos, nivel y presupuesto.",
  alternates: { canonical: `${SITE_URL}/recomendador/` },
};

export default function RecomendadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Selector Inteligente · Amazon España y USA/Latam
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 62px)", lineHeight: 0.94 }}
          >
            Recomendador de ukeleles.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
            Indica el tamaño que mejor encaja con tus manos, tu experiencia tocando, el uso
            principal y tu presupuesto para descubrir qué ukelele real en Amazon merece tu dinero.
          </p>
        </header>

        <UkuleleRecommender publishedSlugs={publishedSlugs} />
      </div>
    </section>
  );
}
