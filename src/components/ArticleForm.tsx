import type { Article, Category } from "@/lib/types";

export function ArticleForm({
  article,
  categories,
  action,
}: {
  article?: Article;
  categories: Category[];
  action: (formData: FormData) => void;
}) {
  const a = article;
  return (
    <form action={action} className="flex flex-col gap-5 max-w-2xl">
      <Field label="Title" name="title" defaultValue={a?.title ?? ""} required />
      <Field label="Slug" name="slug" defaultValue={a?.slug ?? ""} required hint="Unique URL slug, e.g. build-a-reading-habit" />
      <div className="flex flex-col gap-1">
        <label className="text-sm text-secondary" htmlFor="category_id">
          Category
        </label>
        <select
          id="category_id"
          name="category_id"
          defaultValue={a?.category_id ?? ""}
          className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">— None —</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-secondary" htmlFor="excerpt">
          Excerpt
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={2}
          defaultValue={a?.excerpt ?? ""}
          className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-secondary" htmlFor="body">
          Body (HTML)
        </label>
        <textarea
          id="body"
          name="body"
          rows={14}
          required
          defaultValue={a?.body ?? ""}
          className="border border-border rounded-md px-3 py-2 bg-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      <Field label="Cover image URL" name="cover_image" defaultValue={a?.cover_image ?? ""} />
      <Field label="SEO title" name="seo_title" defaultValue={a?.seo_title ?? ""} />
      <div className="flex flex-col gap-1">
        <label className="text-sm text-secondary" htmlFor="seo_description">
          SEO description
        </label>
        <textarea
          id="seo_description"
          name="seo_description"
          rows={2}
          defaultValue={a?.seo_description ?? ""}
          className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-secondary" htmlFor="status">
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={a?.status ?? "draft"}
          className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-primary text-on-primary px-5 py-2 rounded-md cursor-pointer hover:opacity-90 transition-opacity"
        >
          Save
        </button>
        <a
          href="/admin"
          className="border border-border rounded-md px-5 py-2 cursor-pointer hover:border-accent transition-colors"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-secondary" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
      />
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
    </div>
  );
}
