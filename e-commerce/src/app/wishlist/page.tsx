"use client";

import Link from "next/link";
import { Heart, LoaderCircle } from "lucide-react";
import ProductCard from "@/components/mycomponents/ProductCard";
import { useWishlist } from "@/context/wishlistContext";

export default function WishlistPage() {
  const { products, loading, error } = useWishlist();

  if (loading) {
    return <div className="flex min-h-[50vh] items-center justify-center"><LoaderCircle className="animate-spin text-pink-500" size={36} /></div>;
  }

  return (
    <main className="mx-auto min-h-[65vh] max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-500">Your favorites</p>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Wishlist</h1>
          <p className="mt-2 text-gray-500">{products.length} saved {products.length === 1 ? "item" : "items"}</p>
        </div>
        <Heart className="hidden text-pink-200 sm:block" size={42} />
      </div>
      {error && <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
      {products.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-pink-200 bg-pink-50/50 px-6 py-16 text-center">
          <Heart className="mx-auto mb-4 text-pink-300" size={38} />
          <h2 className="text-xl font-semibold text-gray-900">Nothing saved yet</h2>
          <p className="mx-auto mt-2 max-w-md text-gray-500">Tap the heart on products you love and they’ll be waiting here.</p>
          <Link href="/products" className="mt-6 inline-flex rounded-full bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600">Explore products</Link>
        </div>
      )}
    </main>
  );
}
