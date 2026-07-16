import Link from "next/link";
import { saveNewCategory } from "../../actions";

export const dynamic = "force-dynamic";

export default function NewCategoryPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link href="/admin" className="text-sm text-accent cursor-pointer">
        ← Back
      </Link>
      <h1 className="font-display text-3xl font-bold my-4">New Category</h1>
      <form action={saveNewCategory} className="flex flex-col gap-5">
        <Field label="Name" name="name" required />
        <Field label="Slug" name="slug" required hint="e.g. productivity" />
        <div className="flex flex-col gap-1">
          <label className="text-sm text-secondary" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
          />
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
    </div>
  );
}

function Field({
  label,
  name,
  required,
  hint,
}: {
  label: string;
  name: string;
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
        required={required}
        className="border border-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
      />
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
    </div>
  );
}
