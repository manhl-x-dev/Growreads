import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategoryBySlug, getArticlesByCategory, getCategories } from "@/lib/queries";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) return { title: "Category not found" };
  return {
    title: `${cat.name} — GrowReads`,
    description: `Self-improvement reads in ${cat.name}.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [cat, categories, articles] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
    getArticlesByCategory(
      (await getCategoryBySlug(slug))?.id ?? ""
    ),
  ]);

  if (!cat) notFound();

  return (
    <>
      <SiteHeader categories={categories} />
      <main className="mx-auto max-w-5xl px-4 py-10 flex-1">
        <h1 className="font-display text-4xl font-bold mb-2">{cat.name}</h1>
        {cat.description ? (
          <p className="text-secondary mb-8">{cat.description}</p>
        ) : null}

        {articles.length === 0 ? (
          <p className="text-secondary py-16">No articles in this category yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
