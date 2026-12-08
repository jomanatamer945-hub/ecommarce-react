"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useAuth } from "@/context/authContext";
import { useWishlist } from "@/context/wishlistContext";
import type { Product } from "@/types/product.type";
import { useState } from "react";

export default function WishlistButton({ product }: { product: Product }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { products, toggle } = useWishlist();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const saved = products.some((item) => item._id === product._id);

  if (!isAuthenticated && !authLoading) {
    return (
      <Link
        href="/login"
        aria-label="Sign in to save this product"
        title="Sign in to save this product"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-100 text-pink-500 transition hover:bg-pink-50"
      >
        <Heart size={18} />
      </Link>
    );
  }

  async function handleToggle() {
    setBusy(true);
    setError("");
    try {
      await toggle(product);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update wishlist");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        disabled={authLoading || busy}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        title={saved ? "Remove from wishlist" : "Add to wishlist"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-100 text-pink-500 transition hover:bg-pink-50 disabled:opacity-50"
      >
        <Heart size={18} className={saved ? "fill-pink-500" : ""} />
      </button>
      {error && <span className="absolute right-0 top-full z-10 mt-1 w-40 rounded bg-white p-2 text-xs text-red-600 shadow">{error}</span>}
    </div>
  );
}
