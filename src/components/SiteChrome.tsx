import Link from "next/link";

export function SiteHeader({ categories }: { categories: { slug: string; name: string }[] }) {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-5xl px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-display text-2xl font-bold tracking-tight">
          Grow<span className="text-accent">Reads</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {categories.slice(0, 4).map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="hover:text-accent transition-colors cursor-pointer"
            >
              {c.name}
            </Link>
          ))}
          <Link
            href="/admin"
            className="text-secondary hover:text-accent transition-colors cursor-pointer"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-secondary flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} GrowReads. Read. Grow. Win.</span>
        <span className="text-muted-foreground">Self-improvement, one read at a time.</span>
      </div>
    </footer>
  );
}
