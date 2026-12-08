import Image from "next/image";
import { notFound } from "next/navigation";
import ProductCard from "@/components/mycomponents/ProductCard";
import { getCategory } from "@/api/catalog.api";
import { GetAllProducts } from "@/api/product.api";
import { ApiResponseError } from "@/lib/api-response";

export default async function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const categoryPromise = getCategory(categoryId).catch((error: unknown) => {
    if (error instanceof ApiResponseError && error.status === 404) notFound();
    throw error;
  });
  const [categoryResponse, productsResponse] = await Promise.all([
    categoryPromise,
    GetAllProducts({ category: categoryId }),
  ]);
  const category = categoryResponse.data;
  const products = productsResponse.data;

  return (
    <main className="min-h-screen bg-pink-50/30 px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col items-center gap-6 rounded-3xl bg-white p-8 text-center shadow-sm md:flex-row md:text-left">
          <div className="relative h-40 w-full max-w-xs overflow-hidden rounded-2xl bg-pink-50">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[4px] text-pink-500">
              Shop by Category
            </p>
            <h1 className="text-4xl font-bold text-gray-800">{category.name}</h1>
            <p className="mt-3 text-gray-500">{products.length} products</p>
          </div>
        </header>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-white py-16 text-center text-gray-500">
            No products are available in this category right now.
          </p>
        )}
      </div>
    </main>
  );
}
