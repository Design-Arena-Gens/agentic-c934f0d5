import type { Metadata } from "next";
import { books } from "@/data/books";
import BookCard from "@/components/BookCard";

export const metadata: Metadata = {
  title: "Catalog",
};

export default function CatalogPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Catalog</h1>
        <p className="text-sm text-black/70 dark:text-white/70">Browse our latest selection of books.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </div>
  );
}
