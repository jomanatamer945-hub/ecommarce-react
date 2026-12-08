import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Headphones, PackageCheck, Sparkles } from "lucide-react";
import HeroSwiper from "@/components/mycomponents/heroswiper";
import FeaturedProducts from "@/components/mycomponents/FeaturedProducts";
import { getBrands, getCategories } from "@/api/catalog.api";

export default async function HomePage() {
  const [brandResult, categoryResult] = await Promise.allSettled([
    getBrands(),
    getCategories(),
  ]);
  const brands = brandResult.status === "fulfilled" ? brandResult.value.data : [];
  const categories = categoryResult.status === "fulfilled" ? categoryResult.value.data : [];

  return (
    <main className="storefront">
      <HeroSwiper />

      <section className="mx-auto grid max-w-7xl gap-3 px-4 pb-10 sm:grid-cols-3 sm:px-6">
        {[
          { icon: PackageCheck, title: "Fast delivery", text: "Your favorites, delivered to your door." },
          { icon: BadgeCheck, title: "Secure shopping", text: "A simple, safe checkout every time." },
          { icon: Headphones, title: "Here to help", text: "Friendly support whenever you need it." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4 rounded-xl border border-pink-100 bg-pink-50/50 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-pink-500 shadow-sm"><Icon size={21} /></span>
            <div><h2 className="font-semibold text-gray-900">{title}</h2><p className="mt-1 text-sm text-gray-500">{text}</p></div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div><p className="section-kicker">Find your favorites</p><h2 className="section-title">Shop by category</h2></div>
          <Link href="/categories" className="hidden items-center gap-2 text-sm font-semibold text-pink-600 hover:underline sm:flex">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.slice(0, 5).map((category) => (
            <Link key={category._id} href={`/categories/${category._id}`} className="group overflow-hidden rounded-xl border border-pink-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-36 bg-pink-50 sm:h-44"><Image src={category.image} alt={category.name} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
              <div className="flex items-center justify-between p-4"><h3 className="font-semibold text-gray-900">{category.name}</h3><ArrowRight size={16} className="text-pink-400 transition group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
        {categories.length === 0 && <p className="rounded-xl border border-pink-100 bg-white p-6 text-center text-gray-600">Categories are temporarily unavailable. Please try again soon.</p>}
        <Link href="/categories" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-pink-600 sm:hidden">Browse all categories <ArrowRight size={16} /></Link>
      </section>

      <section className="bg-pink-50/60 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div><p className="section-kicker">Good things, trusted names</p><h2 className="section-title">Shop your favorite brands</h2></div>
            <Link href="/brands" className="hidden items-center gap-2 text-sm font-semibold text-pink-600 hover:underline sm:flex">All brands <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {brands.slice(0, 10).map((brand) => (
              <Link key={brand._id} href={`/brands/${brand._id}`} className="group rounded-xl border border-pink-100 bg-white p-5 text-center transition hover:border-pink-300 hover:shadow-md">
                <div className="relative mx-auto mb-3 h-20 w-full"><Image src={brand.image} alt={brand.name} fill sizes="160px" className="object-contain transition group-hover:scale-105" /></div>
                <h3 className="font-semibold text-gray-800 group-hover:text-pink-600">{brand.name}</h3>
              </Link>
            ))}
          </div>
          {brands.length === 0 && <p className="rounded-xl border border-pink-100 bg-white p-6 text-center text-gray-600">Brands are temporarily unavailable. Please try again soon.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><FeaturedProducts /></section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 px-7 py-10 text-white shadow-lg shadow-pink-200/60 sm:flex-row sm:items-center sm:px-12">
          <div><p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-pink-100"><Sparkles size={14} /> A little something special</p><h2 className="text-2xl font-bold sm:text-3xl">Your next favorite is waiting.</h2><p className="mt-2 max-w-lg text-sm text-white/85">Browse the full collection and find just what you need.</p></div>
          <Link href="/products" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-pink-700 transition hover:bg-pink-50">Explore products <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
