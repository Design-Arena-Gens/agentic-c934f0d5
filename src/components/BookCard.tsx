"use client";

import Image from "next/image";
import Link from "next/link";
import type { Book } from "@/data/books";
import { useCart } from "@/context/CartContext";

export default function BookCard({ book }: { book: Book }) {
  const { addToCart, getItemQuantity } = useCart();
  const qty = getItemQuantity(book.id);

  return (
    <div className="rounded-lg border border-black/10 dark:border-white/10 p-4 flex flex-col gap-3 bg-background">
      <Link href={`/books/${book.slug}`} className="block group">
        <div className="w-full h-48 relative overflow-hidden rounded-md border border-black/10 dark:border-white/10">
          <Image
            src={book.coverImage}
            alt={`${book.title} cover`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={false}
          />
        </div>
        <div className="mt-3">
          <h3 className="text-base font-semibold leading-tight line-clamp-2">{book.title}</h3>
          <p className="text-sm text-black/70 dark:text-white/70">{book.author}</p>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between">
        <span className="font-medium">${book.price.toFixed(2)}</span>
        <button
          onClick={() => addToCart(book.id, 1)}
          className="text-sm px-3 py-1.5 rounded-md bg-black text-white dark:bg-white dark:text-black hover:opacity-90"
          aria-label={`Add ${book.title} to cart`}
        >
          {qty > 0 ? `Add (+${qty})` : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
