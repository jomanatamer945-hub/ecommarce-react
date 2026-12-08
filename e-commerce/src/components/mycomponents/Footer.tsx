import Link from "next/link";
import { ArrowRight, Heart, PackageCheck, ShieldCheck } from "lucide-react";

const shopLinks = [
  { href: "/products", label: "All products" },
  { href: "/categories", label: "Categories" },
  { href: "/brands", label: "Brands" },
];

const helpLinks = [
  { href: "/orders", label: "My orders" },
  { href: "/cart", label: "Shopping cart" },
  { href: "/wishlist", label: "Wishlist" },
];

export default function Footer() {
  return (
    <footer className="border-t border-pink-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:py-14">
        <div className="lg:col-span-1">
          <Link href="/" className="text-xl font-black tracking-tight text-gray-900"><span className="text-pink-500">ROSE</span> &amp; CO.</Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-gray-500">A little something for every day. Find pieces you love and make them part of your story.</p>
          <Link href="/products" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-pink-600 hover:text-pink-700">Explore the collection <ArrowRight size={16} /></Link>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">Shop</h2>
          <ul className="mt-4 space-y-3">
            {shopLinks.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-gray-500 transition hover:text-pink-600">{link.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">Your account</h2>
          <ul className="mt-4 space-y-3">
            {helpLinks.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-gray-500 transition hover:text-pink-600">{link.label}</Link></li>)}
            <li><Link href="/login" className="text-sm text-gray-500 transition hover:text-pink-600">Sign in</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">We’re here for you</h2>
          <ul className="mt-4 space-y-3 text-sm text-gray-500">
            <li className="flex items-center gap-3"><PackageCheck size={16} className="text-pink-500" /><span>Discover something new every day</span></li>
            <li className="flex items-center gap-3"><ShieldCheck size={16} className="text-pink-500" /><span>A simple checkout experience</span></li>
            <li className="flex items-center gap-3"><Heart size={16} className="text-pink-500" /><span>Find your next favorite</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-pink-100 bg-pink-50/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>(c) 2026 Rose &amp; Co. All rights reserved.</p>
          <p>Made for the things you love <Heart size={12} className="ml-1 inline fill-pink-400 text-pink-400" /></p>
        </div>
      </div>
    </footer>
  );
}
