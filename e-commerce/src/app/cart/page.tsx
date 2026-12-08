
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LoaderCircle, Minus, Plus, Trash2 } from "lucide-react";
import { readApiResponse } from "@/lib/api-response";


interface CartProduct {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
}

interface CartItem {
  _id: string;
  count: number;
  product: CartProduct;
}

interface CartData {
  products: CartItem[];
  totalCartPrice: number;
}

async function fetchCartData(): Promise<CartData> {
  const response = await fetch("/api/cart", { cache: "no-store" });
  const result = await readApiResponse<{ data: CartData }>(response, "Failed to get cart");
  return result.data as CartData;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyProduct, setBusyProduct] = useState("");
  const [error, setError] = useState("");
  const itemCount = cart?.products.reduce((total, item) => total + item.count, 0) ?? 0;

  async function getCart() {
    try {
      setCart(await fetchCartData());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchCartData()
      .then((data) => setCart(data))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Something went wrong");
      })
      .finally(() => setLoading(false));
  }, []);

  async function updateQuantity(productId: string, count: number) {
    if (count < 1) return;

    try {
      setBusyProduct(productId);
      setError("");

      const response = await fetch("/api/cart", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId, count }),
      });

      await readApiResponse(response, "Failed to update quantity");

      await getCart();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setBusyProduct("");
    }
  }

  async function removeProduct(productId: string) {
    try {
      setBusyProduct(productId);
      setError("");

      const response = await fetch("/api/cart", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      await readApiResponse(response, "Failed to remove product");

      await getCart();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setBusyProduct("");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-pink-400" size={40} />
      </div>
    );
  }

  if (error && !cart) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="mb-4 text-red-500">{error}</p>
        <button
          onClick={getCart}
          className="rounded-lg bg-pink-300 px-6 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!cart || cart.products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-black">
        <h1 className="mb-4 text-3xl font-bold">Your Cart is Empty</h1>
        <p className="mb-6 text-gray-500">
          You havent added any products yet.
        </p>
        <Link
          href="/"
          className="rounded-lg bg-pink-300 px-6 py-3 text-white hover:bg-pink-400"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 text-black">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

      {error && (
        <p className="mb-5 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* Cart Products */}
        <div className="space-y-4 lg:col-span-2">
          {cart.products.map((item) => (
            <div
              key={item._id}
              className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-28 w-full shrink-0 rounded-lg bg-gray-50 sm:w-28">
                <Image
                  src={item.product.imageCover}
                  alt={item.product.title}
                  fill
                  sizes="112px"
                  className="object-contain p-2"
                />
              </div>

              <div className="flex-1">
                <h2 className="font-semibold">
                  {item.product.title}
                </h2>

                <p className="mt-2 font-bold text-pink-400">
                  {item.product.priceAfterDiscount ?? item.product.price} EGP
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.count - 1)
                    }
                    disabled={item.count <= 1 || busyProduct === item.product._id}
                    className="rounded-md border p-2 disabled:opacity-40"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="min-w-6 text-center font-semibold">
                    {busyProduct === item.product._id ? (
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                    ) : (
                      item.count
                    )}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.count + 1)
                    }
                    disabled={busyProduct === item.product._id}
                    className="rounded-md border p-2 disabled:opacity-40"
                  >
                    <Plus size={16} />
                  </button>

                  <button
                    onClick={() => removeProduct(item.product._id)}
                    disabled={busyProduct === item.product._id}
                    className="ml-auto flex items-center gap-1 text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>
                </div>
              </div>

              <p className="font-bold">
              {((item.product.priceAfterDiscount ?? item.product.price) * item.count).toFixed(2)} EGP
              </p>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="h-fit rounded-xl border border-gray-200 p-6">
          <h2 className="mb-5 text-xl font-bold">Order Summary</h2>

          <div className="mb-4 flex justify-between text-gray-600">
            <span>Products</span>
            <span>{itemCount}</span>
          </div>

          <div className="mb-6 flex justify-between border-t pt-4 text-lg font-bold">
            <span>Total</span>
            <span className="text-green-600">
              {cart.totalCartPrice} EGP
            </span>
          </div>

          <Link
  href="/checkout"
  className="block w-full rounded-lg bg-pink-300 py-3 text-center font-semibold text-white hover:bg-pink-400"
>
  Checkout
</Link>

          <Link
            href="/"
            className="mt-4 block text-center text-sm text-pink-400 hover:underline"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}
