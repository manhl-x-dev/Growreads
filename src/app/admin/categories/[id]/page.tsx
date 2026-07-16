import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryAdmin } from "@/lib/admin";
import { saveCategory } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cat = await getCategoryAdmin(id);
  if (!cat) notFound();

  const action = saveCategory.bind(null, id);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link href="/admin" className="text-sm text-accent cursor-pointer">
        ← Back
      </Link>
      <h1 className="font-display text-3xl font-bold my-4">Edit Category</h1>
      <form action={action} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-secondary" htmlFor="name">Name</label>
          <input id="name" name="name" defaultValue={cat.name} required
            className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm text-secondary" htmlFor="slug">Slug</label>
          <input id="slug" name="slug" defaultValue={cat.slug} required
            className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm text-secondary" htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={3} defaultValue={cat.description ?? ""}
            className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="flex gap-3">
          <button type="submit"
            className="bg-primary text-on-primary px-5 py-2 rounded-md cursor-pointer hover:opacity-90 transition-opacity">
            Save
          </button>
          <a href="/admin" className="border border-border rounded-md px-5 py-2 cursor-pointer hover:border-accent transition-colors">
            Cancel
          </a>
        </div>
      </form>
    </div>
  );
}
