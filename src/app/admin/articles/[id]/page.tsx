import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleAdmin, listCategories } from "@/lib/admin";
import { ArticleForm } from "@/components/ArticleForm";
import { saveArticle } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [article, categories] = await Promise.all([
    getArticleAdmin(id),
    listCategories(),
  ]);
  if (!article) notFound();

  const action = saveArticle.bind(null, id);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/admin" className="text-sm text-accent cursor-pointer">
        ← Back
      </Link>
      <h1 className="font-display text-3xl font-bold my-4">Edit Article</h1>
      <ArticleForm article={article} categories={categories} action={action} />
    </div>
  );
}
