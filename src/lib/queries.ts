import { createAnonClient } from "./supabase/anon";
import type { Article, Category } from "./types";

export async function getCategories(): Promise<Category[]> {
  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getPublishedArticles(limit = 12): Promise<Article[]> {
  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*)")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getArticlesByCategory(
  categoryId: string,
  limit = 40
): Promise<Article[]> {
  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*)")
    .eq("status", "published")
    .eq("category_id", categoryId)
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function searchArticles(query: string, limit = 30): Promise<Article[]> {
  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*)")
    .eq("status", "published")
    .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,body.ilike.%${query}%`)
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}
