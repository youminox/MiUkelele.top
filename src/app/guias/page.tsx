import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías, Rankings y Comparativas de Ukeleles",
  description:
    "Archivo completo de guías de aprendizaje, afinación, acordes y comparativas comerciales de ukeleles, cuerdas, afinadores, fundas y accesorios activos en MiUkelele.top.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías y comparativas de ukeleles."
      description="Explora todos los análisis de modelos reales de Amazon, rankings calidad-precio y manuales prácticos de afinación, acordes, rasgueos y cuidado del ukelele."
      articles={articles}
      basePath="/guias/"
      currentPage={currentPage}
      pageSize={ITEMS_PER_HUB_PAGE}
    />
  );
}
