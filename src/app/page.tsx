import { getCategories, getPublishedArticles } from "@/lib/queries";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { ArticleCard } from "@/components/ArticleCard";
import { AdSlot } from "@/components/AdSlot";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, articles] = await Promise.all([
    getCategories(),
    getPublishedArticles(12),
  ]);

  return (
    <>
      <SiteHeader categories={categories} />
      <main className="mx-auto max-w-5xl px-4 py-10 flex-1">
        <section className="text-center py-10 max-w-2xl mx-auto">
          <h1 className="font-display text-5xl font-bold leading-tight">
            Read. Grow. <span className="text-accent">Win.</span>
          </h1>
          <p className="mt-4 text-secondary text-lg">
            Bite-sized self-improvement reads on productivity, mindset, and habits.
          </p>
        </section>

        <AdSlot className="my-8 flex justify-center" />

        {articles.length === 0 ? (
          <p className="text-center text-secondary py-16">
            No articles published yet. Visit the admin panel to add your first post.
          </p>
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
