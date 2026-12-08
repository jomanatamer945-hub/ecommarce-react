import Link from "next/link";
import ProductCard from "./ProductCard";
import { GetAllProducts } from "@/api/product.api";

export default async function FeaturedProducts() {
  const products = await GetAllProducts({ limit: 10 })
    .then((response) => response.data.slice(0, 10))
    .catch(() => []);

  return (
    <section aria-labelledby="featured-products-heading">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="section-kicker">Popular right now</p>
          <h2 id="featured-products-heading" className="section-title">Featured products</h2>
        </div>
        <Link href="/products" className="hidden text-sm font-semibold text-pink-600 hover:underline sm:flex">
          See all products <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      {products.length === 0 && (
        <p className="rounded-2xl border border-pink-100 bg-white p-6 text-center text-gray-600">
          Featured products are temporarily unavailable. Please try again soon.
        </p>
      )}
      <Link href="/products" className="mt-6 inline-flex font-semibold text-pink-600 hover:underline sm:hidden">
        See all products <span aria-hidden="true" className="ml-1">→</span>
      </Link>
    </section>
  );
}
