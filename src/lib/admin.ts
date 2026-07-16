import { createServiceClient } from "./supabase/server";
import type { Article, ArticleInput, Category } from "./types";

export async function listArticlesAdmin(): Promise<Article[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*)")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function listCategories(): Promise<Category[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getArticleAdmin(id: string): Promise<Article | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getCategoryAdmin(id: string): Promise<Category | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function createArticle(input: ArticleInput): Promise<Article> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("articles")
    .insert(input)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateArticle(
  id: string,
  input: Partial<ArticleInput>
): Promise<void> {
  const supabase = createServiceClient();
  const { error } = await supabase.from("articles").update(input).eq("id", id);
  if (error) throw error;
}

export async function deleteArticle(id: string): Promise<void> {
  const supabase = createServiceClient();
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw error;
}

export async function createCategory(input: {
  slug: string;
  name: string;
  description?: string | null;
}): Promise<Category> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("categories")
    .insert(input)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateCategory(
  id: string,
  input: { slug?: string; name?: string; description?: string | null }
): Promise<void> {
  const supabase = createServiceClient();
  const { error } = await supabase.from("categories").update(input).eq("id", id);
  if (error) throw error;
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = createServiceClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}
