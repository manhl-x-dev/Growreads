import { getCategories, getPublishedArticles } from "@/lib/queries";
import { excerptFrom } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const [articles, categories] = await Promise.all([
    getPublishedArticles(1000),
    getCategories(),
  ]);

  const lines: string[] = [];
  lines.push("# GrowReads");
  lines.push("");
  lines.push("> Self-improvement reading site. Bite-sized reads on productivity, mindset, and habits.");
  lines.push("");
  lines.push("## Categories");
  for (const c of categories) {
    lines.push(`- ${c.name}: /category/${c.slug}`);
  }
  lines.push("");
  lines.push("## Articles");
  for (const a of articles) {
    lines.push(`- ${a.title} — ${excerptFrom(a.body, 120)} (/article/${a.slug})`);
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
