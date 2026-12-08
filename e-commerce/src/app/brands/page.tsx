import Image from "next/image";
import Link from "next/link";
import { getBrands } from "@/api/catalog.api";
import type { Brand } from "@/types/brand.type";

export default async function BrandsPage() {
  let brands: Brand[] = [];
  let unavailable = false;
  try {
    ({ data: brands } = await getBrands());
  } catch {
    unavailable = true;
  }

  return (
    <main className="min-h-screen bg-pink-50/40 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[4px] text-pink-500">
            Our Collection
          </p>
          <h1 className="text-4xl font-bold text-gray-800">Explore Our Brands</h1>
          <p className="mt-3 text-gray-500">
            Discover your favorite brands and explore their collections.
          </p>
        </header>

        {unavailable ? (
          <p role="status" className="rounded-2xl bg-white py-16 text-center text-gray-600">
            Brands are temporarily unavailable. Please try again soon.
          </p>
        ) : brands.length === 0 ? (
          <p className="rounded-2xl bg-white py-16 text-center text-gray-500">
            No brands are available right now.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {brands.map((brand) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`}
                className="group rounded-2xl border border-pink-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-2 hover:border-pink-300 hover:shadow-lg"
              >
                <div className="relative mb-4 h-32 overflow-hidden rounded-xl bg-pink-50">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-contain p-4 transition-transform group-hover:scale-110"
                  />
                </div>
                <h2 className="text-center font-semibold text-gray-800 group-hover:text-pink-600">
                  {brand.name}
                </h2>
                <p className="mt-2 text-center text-xs text-pink-500">
                  Explore Collection <span aria-hidden="true">→</span>
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
