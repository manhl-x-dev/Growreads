import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getArticleBySlug, getCategories } from "@/lib/queries";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { AdSlot } from "@/components/AdSlot";
import { formatDate, excerptFrom } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.seo_title ?? article.title,
    description: article.seo_description ?? excerptFrom(article.body),
    openGraph: {
      title: article.seo_title ?? article.title,
      description: article.seo_description ?? excerptFrom(article.body),
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, categories] = await Promise.all([
    getArticleBySlug(slug),
    getCategories(),
  ]);

  if (!article) notFound();

  const cat = article.categories;

  return (
    <>
      <SiteHeader categories={categories} />
      <main className="mx-auto max-w-3xl px-4 py-10 flex-1">
        <article>
          <header className="mb-8">
            {cat ? (
              <Link
                href={`/category/${cat.slug}`}
                className="text-xs uppercase tracking-wide text-accent cursor-pointer"
              >
                {cat.name}
              </Link>
            ) : null}
            <h1 className="font-display text-4xl font-bold leading-tight mt-2">
              {article.title}
            </h1>
            <div className="mt-3 text-sm text-muted-foreground">
              {formatDate(article.published_at ?? article.created_at)}
            </div>
          </header>

          {article.cover_image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.cover_image}
              alt={article.title}
              className="w-full rounded-lg mb-8 aspect-[16/9] object-cover"
            />
          ) : null}

          <AdSlot className="my-6 flex justify-center" />

          <div
            className="prose prose-lg max-w-none leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.body }}
          />

          <AdSlot className="my-8 flex justify-center" />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
