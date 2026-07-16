"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createArticle,
  updateArticle,
  deleteArticle,
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/lib/admin";
import type { ArticleInput } from "@/lib/types";

function readArticleForm(form: FormData): ArticleInput {
  return {
    title: String(form.get("title") ?? ""),
    slug: String(form.get("slug") ?? ""),
    excerpt: (form.get("excerpt") as string) || null,
    body: String(form.get("body") ?? ""),
    cover_image: (form.get("cover_image") as string) || null,
    seo_title: (form.get("seo_title") as string) || null,
    seo_description: (form.get("seo_description") as string) || null,
    category_id: (form.get("category_id") as string) || null,
    status: (form.get("status") as "draft" | "published") ?? "draft",
  };
}

export async function saveNewArticle(form: FormData) {
  await createArticle(readArticleForm(form));
  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function saveArticle(id: string, form: FormData) {
  await updateArticle(id, readArticleForm(form));
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/article/${String(form.get("slug") ?? "")}`);
  redirect("/admin");
}

export async function removeArticle(id: string) {
  await deleteArticle(id);
  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function saveNewCategory(form: FormData) {
  await createCategory({
    name: String(form.get("name") ?? ""),
    slug: String(form.get("slug") ?? ""),
    description: (form.get("description") as string) || null,
  });
  revalidatePath("/admin");
  redirect("/admin");
}

export async function saveCategory(id: string, form: FormData) {
  await updateCategory(id, {
    name: String(form.get("name") ?? ""),
    slug: String(form.get("slug") ?? ""),
    description: (form.get("description") as string) || null,
  });
  revalidatePath("/admin");
  redirect("/admin");
}

export async function removeCategory(id: string) {
  await deleteCategory(id);
  revalidatePath("/admin");
  redirect("/admin");
}
