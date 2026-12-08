"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LoaderCircle, PackageCheck } from "lucide-react";
import { readApiResponse } from "@/lib/api-response";

interface OrderItem {
  _id?: string;
  count?: number;
  price?: number;
  product?: { title?: string; imageCover?: string };
}

interface Order {
  _id: string;
  createdAt?: string;
  totalOrderPrice?: number;
  paymentMethodType?: string;
  isPaid?: boolean;
  isDelivered?: boolean;
  cartItems?: OrderItem[];
}

function getOrders(value: unknown): Order[] {
  if (Array.isArray(value)) return value as Order[];
  if (!value || typeof value !== "object") return [];
  const data = value as { data?: unknown; orders?: unknown };
  const candidate = Array.isArray(data.data) ? data.data : data.orders;
  return Array.isArray(candidate) ? candidate as Order[] : [];
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/orders", { cache: "no-store" })
      .then(async (response) => {
        const result = await readApiResponse<unknown>(response, "Could not load orders");
        return getOrders(result);
      })
      .then((data) => { if (active) setOrders(data); })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Could not load orders");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <div className="flex min-h-[50vh] items-center justify-center"><LoaderCircle className="animate-spin text-pink-500" size={36} /></div>;

  return (
    <main className="mx-auto min-h-[65vh] max-w-5xl px-4 py-12 sm:px-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-pink-500">Your purchases</p>
      <h1 className="mb-8 text-3xl font-bold text-gray-900 sm:text-4xl">Order history</h1>
      {error && <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
      {!error && orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-pink-200 bg-pink-50/50 px-6 py-16 text-center">
          <PackageCheck className="mx-auto mb-4 text-pink-300" size={40} />
          <h2 className="text-xl font-semibold text-gray-900">No orders yet</h2>
          <p className="mt-2 text-gray-500">Your completed purchases will appear here.</p>
          <Link href="/products" className="mt-6 inline-flex rounded-full bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600">Start shopping</Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article key={order._id} className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-pink-50/60 px-5 py-4">
                <div>
                  <h2 className="font-semibold text-gray-900">Order #{order._id.slice(-8)}</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "Date unavailable"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{order.totalOrderPrice ?? 0} EGP</p>
                  <p className="text-xs capitalize text-gray-500">{order.paymentMethodType || "Payment"} · {order.isPaid ? "Paid" : "Payment pending"}</p>
                </div>
              </header>
              <div className="divide-y divide-gray-100 px-5">
                {(order.cartItems || []).map((item, index) => (
                  <div key={item._id || `${order._id}-${index}`} className="flex items-center gap-4 py-4">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-pink-50">
                      {item.product?.imageCover && <Image src={item.product.imageCover} alt={item.product.title || "Ordered product"} fill sizes="56px" className="object-contain p-1" />}
                    </div>
                    <p className="flex-1 font-medium text-gray-800">{item.product?.title || "Product"}</p>
                    <p className="text-sm text-gray-500">Qty {item.count || 1}</p>
                    <p className="font-semibold text-gray-800">{item.price ?? 0} EGP</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
