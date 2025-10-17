"use client";

import { useCart } from "@/context/CartContext";

export function AddToCartButton({ bookId }: { bookId: string }) {
  const { addToCart } = useCart();
  return (
    <button
      onClick={() => addToCart(bookId, 1)}
      className="px-4 py-2 rounded-md bg-black text-white dark:bg-white dark:text-black hover:opacity-90"
    >
      Add to cart
    </button>
  );
}
