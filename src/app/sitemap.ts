import type { MetadataRoute } from "next";
import { getCategories, getPublishedArticles } from "@/lib/queries";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [articles, categories] = await Promise.all([
    getPublishedArticles(1000),
    getCategories(),
  ]);

  const staticRoutes = [
    { url: base, lastModified: new Date() },
    { url: `${base}/search`, lastModified: new Date() },
  ];

  const articleRoutes = articles.map((a) => ({
    url: `${base}/article/${a.slug}`,
    lastModified: new Date(a.updated_at),
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${base}/category/${c.slug}`,
    lastModified: new Date(c.created_at),
  }));

  return [...staticRoutes, ...articleRoutes, ...categoryRoutes];
}
