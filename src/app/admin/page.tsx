import Link from "next/link";
import { listArticlesAdmin, listCategories } from "@/lib/admin";
import { removeArticle, removeCategory } from "./actions";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [articles, categories] = await Promise.all([
    listArticlesAdmin(),
    listCategories(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold">Content Manager</h1>
        <Link
          href="/admin/articles/new"
          className="bg-primary text-on-primary px-4 py-2 rounded-md cursor-pointer hover:opacity-90 transition-opacity text-sm"
        >
          + New Article
        </Link>
      </div>

      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">Categories</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/admin/categories/${c.id}`}
              className="border border-border rounded-full px-3 py-1 text-sm hover:border-accent transition-colors cursor-pointer"
            >
              {c.name}
            </Link>
          ))}
          <Link
            href="/admin/categories/new"
            className="border border-dashed border-border rounded-full px-3 py-1 text-sm text-secondary cursor-pointer"
          >
            + Category
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Articles ({articles.length})</h2>
        <div className="border border-border rounded-lg divide-y divide-border">
          {articles.length === 0 ? (
            <p className="p-6 text-secondary">No articles yet.</p>
          ) : (
            articles.map((a) => (
              <div
                key={a.id}
                className="p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <Link
                    href={`/admin/articles/${a.id}`}
                    className="font-medium cursor-pointer hover:text-accent transition-colors"
                  >
                    {a.title}
                  </Link>
                  <div className="text-xs text-muted-foreground mt-1">
                    /{a.slug} · {a.status} · {formatDate(a.updated_at)}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link
                    href={`/admin/articles/${a.id}`}
                    className="text-sm border border-border rounded px-3 py-1 cursor-pointer hover:border-accent transition-colors"
                  >
                    Edit
                  </Link>
                  <form action={removeArticle.bind(null, a.id)}>
                    <button
                      type="submit"
                      className="text-sm border border-destructive text-destructive rounded px-3 py-1 cursor-pointer hover:bg-destructive hover:text-white transition-colors"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
