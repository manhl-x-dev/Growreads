import { getCategories, searchArticles } from "@/lib/queries";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const categories = await getCategories();
  const results = q.trim() !== "" ? await searchArticles(q, 30) : [];

  return (
    <>
      <SiteHeader categories={categories} />
      <main className="mx-auto max-w-5xl px-4 py-10 flex-1">
        <h1 className="font-display text-4xl font-bold mb-6">Search</h1>
        <form method="get" className="mb-8 flex gap-2">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search articles…"
            className="flex-1 border border-border rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="bg-primary text-on-primary px-5 py-2 rounded-md cursor-pointer hover:opacity-90 transition-opacity"
          >
            Search
          </button>
        </form>

        {q.trim() !== "" && (
          <>
            <p className="text-secondary mb-4">
              {results.length} result{results.length === 1 ? "" : "s"} for “{q}”
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
