import Link from "next/link";

export default function AdminLogin() {
  return (
    <main className="mx-auto max-w-md px-4 py-24">
      <h1 className="font-display text-3xl font-bold mb-6">Admin Access</h1>
      <form method="get" action="/admin" className="flex flex-col gap-4">
        <label className="text-sm text-secondary" htmlFor="t">
          Admin token
        </label>
        <input
          id="t"
          name="t"
          type="password"
          required
          className="border border-border rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="submit"
          className="bg-primary text-on-primary px-5 py-2 rounded-md cursor-pointer hover:opacity-90 transition-opacity"
        >
          Enter
        </button>
      </form>
      <Link href="/" className="inline-block mt-6 text-sm text-accent cursor-pointer">
        ← Back to site
      </Link>
    </main>
  );
}
