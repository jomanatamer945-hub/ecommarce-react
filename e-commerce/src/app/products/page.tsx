import Link from "next/link";
import ProductCard from "@/components/mycomponents/ProductCard";
import { GetAllProducts } from "@/api/product.api";
import { getBrands, getCategories } from "@/api/catalog.api";
import type { GetAllProductsResponse } from "@/types/product.type";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const keyword = first(params.keyword) || "";
  const brand = first(params.brand) || "";
  const category = first(params.category) || "";
  const sort = first(params.sort) || "";
  const page = first(params.page) || "1";

  const [productResult, brandResult, categoryResult] = await Promise.allSettled([
    GetAllProducts({ keyword, brand, category, sort, page, limit: 12 }),
    getBrands(),
    getCategories(),
  ]);
  const productResponse: GetAllProductsResponse | null =
    productResult.status === "fulfilled" ? productResult.value : null;
  const brands = brandResult.status === "fulfilled" ? brandResult.value.data : [];
  const categories = categoryResult.status === "fulfilled" ? categoryResult.value.data : [];
  const products = productResponse?.data ?? [];
  const totalResults = productResponse?.results ?? 0;
  const totalPages = productResponse?.metadata.numberOfPages ?? 0;
  const currentPage = productResponse?.metadata.currentPage ?? 1;
  const apiUnavailable = productResult.status === "rejected" || brandResult.status === "rejected" || categoryResult.status === "rejected";
  const baseQuery = new URLSearchParams();
  if (keyword) baseQuery.set("keyword", keyword);
  if (brand) baseQuery.set("brand", brand);
  if (category) baseQuery.set("category", category);
  if (sort) baseQuery.set("sort", sort);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8 rounded-3xl bg-gradient-to-r from-pink-100 via-rose-50 to-white px-6 py-10 sm:px-10">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-500">The collection</p>
        <h1 className="text-4xl font-bold text-gray-900">Find your next favorite</h1>
        <p className="mt-3 max-w-xl text-gray-600">Explore the latest pieces from the brands and categories you love.</p>
      </header>

      {apiUnavailable && (
        <p role="status" className="mb-6 rounded-xl bg-amber-50 p-4 text-amber-800">
          Some store data is temporarily unavailable. Please try again soon.
        </p>
      )}

      <form action="/products" className="mb-8 grid gap-3 rounded-2xl border border-pink-100 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
        <input name="keyword" defaultValue={keyword} placeholder="Search products…" className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-pink-400" />
        <select name="category" defaultValue={category} className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-pink-400">
          <option value="">All categories</option>
          {categories.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
        </select>
        <select name="brand" defaultValue={brand} className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-pink-400">
          <option value="">All brands</option>
          {brands.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
        </select>
        <select name="sort" defaultValue={sort} className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-pink-400">
          <option value="">Recommended</option>
          <option value="price">Price: low to high</option>
          <option value="-price">Price: high to low</option>
          <option value="-ratingsAverage">Top rated</option>
        </select>
        <button className="rounded-xl bg-pink-500 px-5 py-3 font-semibold text-white transition hover:bg-pink-600">Apply filters</button>
      </form>

      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-gray-500">{totalResults} products</p>
        {(keyword || brand || category || sort) && <Link href="/products" className="text-sm font-semibold text-pink-600 hover:underline">Clear filters</Link>}
      </div>
      {products.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      ) : apiUnavailable ? null : (
        <div className="rounded-3xl border border-dashed border-pink-200 bg-pink-50/50 py-20 text-center">
          <h2 className="text-xl font-semibold text-gray-900">No products match these filters</h2>
          <p className="mt-2 text-gray-500">Try another search or clear the filters.</p>
        </div>
      )}
      {totalPages > 1 && (
        <nav aria-label="Product pages" className="mt-10 flex items-center justify-center gap-4">
          {Number(page) > 1 && <Link href={`/products?${new URLSearchParams({ ...Object.fromEntries(baseQuery), page: String(Number(page) - 1) })}`} className="rounded-full border border-pink-200 px-5 py-2 font-semibold text-pink-600 hover:bg-pink-50">Previous</Link>}
          <span className="text-sm text-gray-500">Page {currentPage} of {totalPages}</span>
          {Number(page) < totalPages && <Link href={`/products?${new URLSearchParams({ ...Object.fromEntries(baseQuery), page: String(Number(page) + 1) })}`} className="rounded-full border border-pink-200 px-5 py-2 font-semibold text-pink-600 hover:bg-pink-50">Next</Link>}
        </nav>
      )}
    </main>
  );
}
