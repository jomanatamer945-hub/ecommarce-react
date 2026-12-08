import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/api/catalog.api";
import type { Category } from "@/types/product.type";

export default async function CategoriesPage() {
  let categories: Category[] = [];
  let unavailable = false;
  try {
    ({ data: categories } = await getCategories());
  } catch {
    unavailable = true;
  }

  return (
    <main className="min-h-screen bg-pink-50/40 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[4px] text-pink-500">
            Browse the Store
          </p>
          <h1 className="text-4xl font-bold text-gray-800">Shop by Category</h1>
          <p className="mt-3 text-gray-500">
            Find products from the collections you love.
          </p>
        </header>
        {unavailable ? (
          <p role="status" className="rounded-2xl bg-white py-16 text-center text-gray-600">
            Categories are temporarily unavailable. Please try again soon.
          </p>
        ) : categories.length === 0 ? (
          <p className="rounded-2xl bg-white py-16 text-center text-gray-500">
            No categories are available right now.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/categories/${category._id}`}
                className="group rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-pink-300 hover:shadow-lg"
              >
                <div className="relative mb-4 h-32 overflow-hidden rounded-xl bg-pink-50">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h2 className="font-semibold text-gray-800 group-hover:text-pink-600">
                  {category.name}
                </h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
