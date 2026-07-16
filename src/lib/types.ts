export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  created_at: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  seo_title: string | null;
  seo_description: string | null;
  category_id: string | null;
  cover_image: string | null;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
  categories?: Category | null;
};

export type ArticleInput = {
  slug: string;
  title: string;
  excerpt?: string | null;
  body: string;
  seo_title?: string | null;
  seo_description?: string | null;
  category_id?: string | null;
  cover_image?: string | null;
  status: "draft" | "published";
};
