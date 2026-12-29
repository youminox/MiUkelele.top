import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) return { title: "Categoría no encontrada" };

  return {
    title: `${cluster.name} — Comparativas y Guías`,
    description: cluster.description,
    alternates: { canonical: `${SITE_URL}/categoria/${cluster.id}/` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const { page } = await searchParams;
  const cluster = getClusterById(slug);
  if (!cluster) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const currentPage = Math.max(1, Number(page) || 1);

  return (
    <ClusterHubView
      cluster={cluster}
      title={cluster.name}
      description={cluster.description}
      articles={articles}
      basePath={`/categoria/${cluster.id}/`}
      currentPage={currentPage}
      pageSize={ITEMS_PER_HUB_PAGE}
    />
  );
}
