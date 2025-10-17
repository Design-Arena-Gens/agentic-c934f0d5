"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getBookById } from "@/data/books";
import { useMemo } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();

  const lines = useMemo(() => {
    return items
      .map((it) => {
        const book = getBookById(it.bookId);
        if (!book) return null;
        return { book, quantity: it.quantity, lineTotal: book.price * it.quantity };
      })
      .filter(Boolean) as { book: ReturnType<typeof getBookById> extends infer T ? Exclude<T, undefined> : never; quantity: number; lineTotal: number }[];
  }, [items]);

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);

  if (lines.length === 0) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link href="/books" className="underline">Browse the catalog</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Your Cart</h1>
      <div className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
        {lines.map(({ book, quantity, lineTotal }) => (
          <div key={book.id} className="py-4 grid grid-cols-[96px_1fr_auto] gap-4 items-center">
            <div className="relative w-24 h-24 overflow-hidden rounded border border-black/10 dark:border-white/10">
              <Image src={book.coverImage} alt={book.title} fill className="object-cover" />
            </div>
            <div>
              <div className="font-medium leading-tight">{book.title}</div>
              <div className="text-sm text-black/70 dark:text-white/70">{book.author}</div>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <label htmlFor={`qty-${book.id}`}>Qty</label>
                <input
                  id={`qty-${book.id}`}
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => updateQuantity(book.id, Math.max(1, Number(e.target.value)))}
                  className="w-16 px-2 py-1 rounded border border-black/20 dark:border-white/20 bg-transparent"
                />
                <button onClick={() => removeFromCart(book.id)} className="text-red-600 hover:underline ml-2">Remove</button>
              </div>
            </div>
            <div className="text-right font-semibold">${lineTotal.toFixed(2)}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <button onClick={clearCart} className="text-sm hover:underline">Clear cart</button>
        <div className="text-lg font-bold">Subtotal: ${subtotal.toFixed(2)}</div>
      </div>
      <button className="w-full md:w-auto px-5 py-2.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700">Checkout</button>
    </div>
  );
}
