import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBookBySlug } from "@/data/books";
import { notFound } from "next/navigation";
import { AddToCartButton } from "./ui";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const book = getBookBySlug(params.slug);
  if (!book) return { title: "Book not found" };
  return { title: book.title, description: book.description };
}

export default function BookDetail({ params }: { params: { slug: string } }) {
  const book = getBookBySlug(params.slug);
  if (!book) return notFound();

  return (
    <div className="space-y-6">
      <Link href="/books" className="text-sm hover:underline">← Back to Catalog</Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="w-full h-80 relative overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
          <Image src={book.coverImage} alt={`${book.title} cover`} fill className="object-cover" />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold leading-tight">{book.title}</h1>
          <p className="text-black/80 dark:text-white/80">by {book.author}</p>
          <p className="text-sm text-black/70 dark:text-white/70">Category: {book.category}</p>
          <p className="text-base">{book.description}</p>
          <div className="flex items-center justify-between pt-4">
            <span className="text-xl font-semibold">${book.price.toFixed(2)}</span>
            <AddToCartButton bookId={book.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
