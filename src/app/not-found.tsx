import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center flex-1">
      <h1 className="font-display text-6xl font-bold">404</h1>
      <p className="text-secondary mt-4 text-lg">We couldn’t find that page.</p>
      <Link
        href="/"
        className="inline-block mt-8 bg-primary text-on-primary px-6 py-3 rounded-md cursor-pointer hover:opacity-90 transition-opacity"
      >
        Back to home
      </Link>
    </main>
  );
}
