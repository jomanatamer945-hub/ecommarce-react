import Image from "next/image";
import { notFound } from "next/navigation";
import ProductCard from "@/components/mycomponents/ProductCard";
import { getBrand } from "@/api/catalog.api";
import { GetAllProducts } from "@/api/product.api";
import { ApiResponseError } from "@/lib/api-response";

export default async function BrandDetailsPage({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) {
  const { brandId } = await params;
  const brandPromise = getBrand(brandId).catch((error: unknown) => {
    if (error instanceof ApiResponseError && error.status === 404) notFound();
    throw error;
  });
  const [brandResponse, productsResponse] = await Promise.all([
    brandPromise,
    GetAllProducts({ brand: brandId }),
  ]);
  const brand = brandResponse.data;
  const products = productsResponse.data;

  return (
    <main className="min-h-screen bg-pink-50/30 px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 rounded-3xl border border-pink-100 bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="relative h-40 w-full max-w-xs shrink-0 rounded-2xl bg-pink-50">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-contain p-5"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[4px] text-pink-500">
                Official Collection
              </p>
              <h1 className="mb-3 text-4xl font-bold text-gray-800">
                {brand.name}
              </h1>
              <p className="mb-4 text-gray-500">
                Discover the latest products from {brand.name}.
              </p>
              <span className="inline-block rounded-full bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-600">
                {products.length} Products
              </span>
            </div>
          </div>
        </header>

        <section>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-3xl font-bold text-gray-800">
              {brand.name} Collection
            </h2>
            <p className="text-sm text-gray-500">
              Showing {products.length} products
            </p>
          </div>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
              <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white py-20 text-center">
              <h3 className="text-xl font-semibold text-gray-700">
                No Products Found
              </h3>
              <p className="mt-2 text-gray-400">
                This brand has no available products right now.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
