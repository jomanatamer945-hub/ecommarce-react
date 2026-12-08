"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Search, ShoppingBag, UserRound } from "lucide-react";
import { useAuth } from "@/context/authContext";

const baseLinks = [
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/brands", label: "Brands" },
];

export default function Navbar() {
  const { isAuthenticated, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  async function handleLogout() {
    try {
      await logout();
      router.replace("/");
    } catch {
      // Keep the session UI as-is when the logout request fails.
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-pink-100 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap">
        <Link href="/" className="shrink-0 text-xl font-black tracking-tight text-gray-900">
          <span className="text-pink-500">ROSE</span> &amp; CO.
        </Link>
        <div className="order-3 flex w-full items-center justify-center gap-5 text-sm font-medium text-gray-600 lg:order-none lg:w-auto">
          {baseLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition hover:text-pink-600 ${pathname.startsWith(link.href) ? "text-pink-600" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <form action="/products" role="search" className="order-2 flex h-10 min-w-0 flex-1 items-center rounded-full border border-pink-100 bg-pink-50/50 px-4 focus-within:border-pink-300 focus-within:bg-white lg:order-none lg:max-w-sm">
          <Search size={17} className="shrink-0 text-pink-400" aria-hidden="true" />
          <input name="keyword" type="search" placeholder="Search products..." aria-label="Search products" className="w-full min-w-0 bg-transparent px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400" />
          <button type="submit" className="sr-only">Search</button>
        </form>
        <div className="order-1 flex items-center gap-2 text-sm font-semibold lg:order-none">
          {loading ? (
            <span className="text-gray-400">Loading…</span>
          ) : isAuthenticated ? (
            <>
              <Link href="/wishlist" aria-label="Wishlist" className="rounded-full p-2 text-gray-700 hover:bg-pink-50 hover:text-pink-600">
                <Heart size={19} />
              </Link>
              <Link href="/cart" aria-label="Cart" className="rounded-full p-2 text-gray-700 hover:bg-pink-50 hover:text-pink-600">
                <ShoppingBag size={19} />
              </Link>
              <div className="hidden items-center gap-3 md:flex">
                <Link href="/orders" className="text-gray-600 hover:text-pink-600">Orders</Link>
                <Link href="/change-password" aria-label="Account and password" className="rounded-full p-2 text-gray-700 hover:bg-pink-50 hover:text-pink-600">
                  <UserRound size={18} />
                </Link>
                <button onClick={handleLogout} className="rounded-full border border-pink-200 px-4 py-2 text-pink-600 transition hover:bg-pink-50">
                  Log out
                </button>
              </div>
              <div className="flex items-center gap-3 md:hidden">
                <Link href="/orders" className="text-gray-600">Orders</Link>
                <Link href="/change-password" className="text-gray-600">Account</Link>
                <button onClick={handleLogout} className="text-pink-600">Log out</button>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 text-gray-600 hover:text-pink-600">Log in</Link>
              <Link href="/register" className="rounded-full bg-pink-500 px-4 py-2 text-white transition hover:bg-pink-600">Join us</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
