import Link from "next/link";
import { books } from "@/data/books";
import BookCard from "@/components/BookCard";

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="rounded-xl border border-black/10 dark:border-white/10 p-8 bg-gradient-to-br from-amber-50 to-white dark:from-zinc-900 dark:to-black">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">PageTurner Bookstore</h1>
        <p className="mt-2 text-black/70 dark:text-white/70 max-w-2xl">
          Discover your next favorite read across fiction, sci‑fi, thrillers, and more.
        </p>
        <div className="mt-6">
          <Link href="/books" className="inline-block px-5 py-2.5 rounded-md bg-black text-white dark:bg-white dark:text-black hover:opacity-90">
            Browse Catalog
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured</h2>
          <Link href="/books" className="text-sm hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.slice(0, 3).map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      </section>
    </div>
  );
}
