import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/types/product.type";
import AddToCartButton from "@/components/mycomponents/addtocartButton";
import WishlistButton from "@/components/mycomponents/WishlistButton";

export default function ProductCard({ product }: { product: Product }) {
  const price = product.priceAfterDiscount ?? product.price;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-pink-100 bg-white text-black shadow-sm transition hover:-translate-y-1 hover:border-pink-300 hover:shadow-xl">
      <Link href={`/products/${product._id}`} className="flex-1">
        <div className="relative h-64 w-full overflow-hidden bg-pink-50 p-4">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
            className="object-contain p-3 transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 shadow-sm">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold text-gray-700">
              {product.ratingsAverage}
            </span>
          </div>
        </div>
        <div className="space-y-2 p-4 pb-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-pink-500">
            {product.category.name}
          </p>
          <h3 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 text-gray-800 transition-colors group-hover:text-pink-600">
            {product.title}
          </h3>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2 px-4 pb-4 pt-3">
        <div>
          <p className="text-xs text-gray-400">Price</p>
          <p className="text-lg font-bold text-pink-600">
            {price.toFixed(2)} EGP
          </p>
          {price < product.price && (
            <p className="text-xs text-gray-400 line-through">
              {product.price.toFixed(2)} EGP
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <WishlistButton product={product} />
          <AddToCartButton productId={product._id} />
        </div>
      </div>
    </article>
  );
}
