import { listCategories } from "@/lib/admin";
import { ArticleForm } from "@/components/ArticleForm";
import Link from "next/link";
import { saveNewArticle } from "../../actions";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const categories = await listCategories();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/admin" className="text-sm text-accent cursor-pointer">
        ← Back
      </Link>
      <h1 className="font-display text-3xl font-bold my-4">New Article</h1>
      <ArticleForm categories={categories} action={saveNewArticle} />
    </div>
  );
}
