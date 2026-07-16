import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ article }: { article: Article }) {
  const cat = article.categories;
  return (
    <article className="group flex flex-col border border-border rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow">
      {article.cover_image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.cover_image}
          alt={article.title}
          className="aspect-[16/9] w-full object-cover"
          loading="lazy"
        />
      ) : null}
      <div className="p-5 flex flex-col gap-2 flex-1">
        {cat ? (
          <Link
            href={`/category/${cat.slug}`}
            className="text-xs uppercase tracking-wide text-accent cursor-pointer"
          >
            {cat.name}
          </Link>
        ) : null}
        <h3 className="font-display text-xl font-semibold leading-snug">
          <Link href={`/article/${article.slug}`} className="cursor-pointer group-hover:text-accent transition-colors">
            {article.title}
          </Link>
        </h3>
        <p className="text-secondary text-sm line-clamp-3">{article.excerpt}</p>
        <div className="mt-auto pt-3 text-xs text-muted-foreground">
          {formatDate(article.published_at ?? article.created_at)}
        </div>
      </div>
    </article>
  );
}
